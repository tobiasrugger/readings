/* presence/presence.js \u2014 T-561 (Dec 8 2026). Class-time tracking for Mr. Toby.
   Loaded by track.js on every student page. Once a minute, while THIS tab is the one on screen,
   it writes one row to student_presence: who, which minute, which page.
   No row = the page was not on screen (another tab, another app, laptop shut, or not signed in).
   Reads nothing; one tiny insert per minute; duplicates (two tabs, same minute) are ignored by the server.
   Owner: Teacher Home chat (home/). Report: /readings/home/time.html */
(function () {
  if (window.__galPresence) return; window.__galPresence = 1;
  var SUPA_URL = 'https://lhmwtfyceilgndpygivj.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
  var TEACHERISH = /(dashboard|teacher|gradebook|\/desk\/|\/assign\/|\/shelves\/|\/year\/|\/reports\/|\/audit\/|\/atlas\/|\/home\/|\/checkin\/|\/progress\/|preview)/i;
  var STALE = 3 * 3600e3;          // a sign-in older than 3 h on this browser is not trusted (shared Chromebooks)
  try {
    if (TEACHERISH.test(location.pathname)) return;
    if (new URLSearchParams(location.search).get('view') === 'teacher') return;
  } catch (e) {}
  var last = '';
  function who() {
    try {
      var e = String(localStorage.getItem('gal_student_email') || '').trim().toLowerCase();
      if (!e || e.indexOf('@') < 0) return '';
      var at = +(localStorage.getItem('gal_student_at') || 0);
      if (at && Date.now() - at > STALE) return '';
      return e;
    } catch (x) { return ''; }
  }
  function page() {
    var p = location.pathname.replace(/^\/readings\//, '').replace(/index\.html?$/, '').replace(/\/+$/, '');
    var q = location.search.match(/[?&](mode=test|practice=1|set=[^&]+|a=[^&]+|story=[^&]+|lesson=[^&]+|tab=[^&]+)/g);
    return (p || 'home') + (q ? q.join('').replace(/^&/, '?') : '');
  }
  function beat() {
    if (document.visibilityState !== 'visible') return;
    var email = who(); if (!email) return;
    var d = new Date(); d.setSeconds(0, 0);
    var minute = d.toISOString();
    if (minute === last) return;
    last = minute;
    var meta = window.GAL_META || {};
    var row = { email: email, minute: minute, page: page().slice(0, 200),
      title: String(meta.title || document.title || '').slice(0, 160),
      focus: (typeof document.hasFocus === 'function') ? document.hasFocus() : true };
    try {
      fetch(SUPA_URL + '/rest/v1/student_presence?on_conflict=email,minute', {
        method: 'POST', keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json',
          Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify([row])
      }).catch(function () {});
    } catch (e) {}
  }
  setTimeout(beat, 4000);                     // first beat once the sign-in has had a moment
  setInterval(beat, 20000);                   // checks every 20 s, sends at most once per minute
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(beat, 500); });

  /* ---- T-576 (Dec 10 2026): \ud83d\udce3 a message from Mr. Toby (teacher_msgs, sent from Teacher Home).
     Every 30 s while this tab is on screen: one small read for this student's newest unseen
     message from the last 3 hours. Shown as a banner at the top of whatever page they are on,
     in English + their language, with a Go there button (our pages only). Marks seen_at when
     shown and done_at when they press Go there. ---- */
  var MSG_SEEN = {}, BOX = null;
  var GO_L = { es: 'Ir all\u00ed', 'zh-CN': '\u53bb\u90a3\u91cc', yue: '\u53bb\u55f0\u5ea6', ar: '\u0627\u0630\u0647\u0628 \u0625\u0644\u0649 \u0647\u0646\u0627\u0643', vi: '\u0110i \u0111\u1ebfn \u0111\u00f3', th: '\u0e44\u0e1b\u0e17\u0e35\u0e48\u0e19\u0e31\u0e48\u0e19', ne: '\u0924\u094d\u092f\u0939\u093e\u0901 \u091c\u093e\u0928\u0941\u0939\u094b\u0938\u094d' };
  var NAME2CODE = { spanish: 'es', chinese: 'zh-CN', mandarin: 'zh-CN', cantonese: 'yue', arabic: 'ar', vietnamese: 'vi', thai: 'th', nepali: 'ne',
    darija: 'ary', russian: 'ru', urdu: 'ur', tagalog: 'tl', french: 'fr', korean: 'ko', hindi: 'hi', somali: 'so' };
  var PROXY = 'https://script.google.com/macros/s/AKfycbwbFr3oopIITlxKDhI5wGhEZdomWc3tmB5ZSK6NpBVisPAz-CMA4uKiruXDkCEU3T0Q/exec';
  function lang() {
    var v = ''; try { v = String(localStorage.getItem('vocab_lang') || '').trim(); } catch (e) {}
    if (!v || /^(en|english|none)$/i.test(v)) return '';
    if (/^[a-z]{2,3}(-[A-Za-z]{2})?$/.test(v)) return v === 'zh' ? 'zh-CN' : v;
    var k = v.toLowerCase(); for (var n in NAME2CODE) if (k.indexOf(n) >= 0) return NAME2CODE[n];
    return '';
  }
  function hdr(x) { var h = { apikey: KEY, Authorization: 'Bearer ' + KEY }; for (var k in (x || {})) h[k] = x[k]; return h; }
  function safeHref(h) {
    h = String(h || '').trim(); if (!h) return '';
    if (/^https:\/\/tobiasrugger\.github\.io\/readings\//.test(h)) return h;
    if (/^\/readings\/[^\s"'<>]*$/.test(h)) return h;
    return '';
  }
  function hereAlready(h) {
    try { var u = new URL(h, location.href); if (u.pathname.replace(/index\.html?$/, '') !== location.pathname.replace(/index\.html?$/, '')) return false;
      var want = u.searchParams.get('mode'), have = new URLSearchParams(location.search).get('mode');
      return (want || '') === (have || ''); } catch (e) { return false; }
  }
  function mark(id, field) {
    var b = {}; b[field] = new Date().toISOString();
    try { fetch(SUPA_URL + '/rest/v1/teacher_msgs?id=eq.' + id, { method: 'PATCH', keepalive: true,
      headers: hdr({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(b) }).catch(function () {}); } catch (e) {}
  }
  function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
  function show(m) {
    if (BOX) BOX.remove();
    var href = safeHref(m.href), here = href && hereAlready(href), lg = lang();
    BOX = el('div', 'position:fixed;left:0;right:0;top:0;z-index:2147483000;display:flex;justify-content:center;padding:10px;pointer-events:none;font-family:Nunito,system-ui,sans-serif');
    BOX.setAttribute('translate', 'no'); BOX.id = 'galMsg';
    var card = el('div', 'pointer-events:auto;max-width:720px;width:100%;background:#fff8d6;border:3px solid #22302b;border-radius:14px;box-shadow:0 8px 26px rgba(0,0,0,.35);padding:12px 16px;color:#22302b');
    var top = el('div', 'font-weight:900;font-size:1.05rem;margin-bottom:4px', '\ud83d\udce3 Mr. Toby:');
    var en = el('div', 'font-size:1.35rem;font-weight:800;line-height:1.3', m.text || (m.title ? 'Please go to ' + m.title + '.' : ''));
    var tr = el('div', 'font-size:1.15rem;line-height:1.3;margin-top:4px;color:#1d4f91;font-weight:700', '');
    var row = el('div', 'display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:10px');
    var ok = el('button', 'font:inherit;font-weight:900;font-size:1rem;border:2px solid #22302b;background:#fff;border-radius:10px;padding:6px 16px;cursor:pointer', here ? '\u2713 OK' : 'OK');
    ok.onclick = function () { BOX.remove(); BOX = null; };
    if (href && !here) {
      var go = el('button', 'font:inherit;font-weight:900;font-size:1.1rem;border:2px solid #12302a;background:#1F4D3D;color:#fff;border-radius:10px;padding:6px 18px;cursor:pointer',
        'Go there \u2192 ' + (m.title || '') + (lg && GO_L[lg] ? '  \u00b7  ' + GO_L[lg] : ''));
      go.onclick = function () { mark(m.id, 'done_at'); setTimeout(function () { location.href = href; }, 150); };
      row.appendChild(ok); row.appendChild(go);
    } else {
      if (here) en.textContent += ' \u2713';
      row.appendChild(ok);
    }
    card.appendChild(top); card.appendChild(en); card.appendChild(tr); card.appendChild(row); BOX.appendChild(card);
    (document.body || document.documentElement).appendChild(BOX);
    mark(m.id, 'seen_at');
    if (lg && en.textContent) {
      fetch(PROXY + '?action=translate&mode=sentence&idiom=' + encodeURIComponent(en.textContent.replace(/ \u2713$/, '')) + '&meaning=&lang=' + encodeURIComponent(lg))
        .then(function (r) { return r.json(); }).then(function (d) { var t = d && d.translation; var v = t && typeof t === 'object' ? (t.equiv || t.meaning || '') : (t || ''); if (v && BOX) tr.textContent = String(v); }).catch(function () {});
    }
  }
  var lastPoll = 0;
  function poll() {
    if (document.visibilityState !== 'visible' || Date.now() - lastPoll < 25000) return;
    var email = who(); if (!email) return;
    lastPoll = Date.now();
    var user = email.split('@')[0], since = new Date(Date.now() - 3 * 3600e3).toISOString();
    fetch(SUPA_URL + '/rest/v1/teacher_msgs?select=id,text,href,title,created_at&student=eq.' + encodeURIComponent(user) +
      '&seen_at=is.null&created_at=gte.' + encodeURIComponent(since) + '&order=created_at.desc&limit=1', { headers: hdr() })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { var m = rows && rows[0]; if (m && !MSG_SEEN[m.id]) { MSG_SEEN[m.id] = 1; show(m); } })
      .catch(function () {});
  }
  setTimeout(poll, 5000);
  setInterval(poll, 30000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(poll, 800); });

  window.GAL_PRESENCE = { beat: beat, who: who, page: page, poll: poll };
})();

/* presence/presence.js — T-561 (Dec 8 2026). Class-time tracking for Mr. Toby.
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
  window.GAL_PRESENCE = { beat: beat, who: who, page: page };
})();

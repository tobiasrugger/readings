/* =============================================================================================
   Weekend pre-translate — T-506 (Nov 29 2026). Google Apps Script. Paste ALL of this into a new
   Apps Script project (script.google.com → New project), Save, then pick "setup" and press ▶ Run once.

   What it does, every hour on Saturdays and Sundays (Pacific time):
     1. reads every item the 🌐 Pre-translate boxes registered (Supabase table pretr_items) whose 🤖 switch is on;
     2. for each item, in the languages it was last run in (else its box's default ticks), finds the lines
        not yet saved in song_tr — the cache the student pages read first;
     3. asks the SAME translator the pages use (the Idiom Island proxy), saves each answer to song_tr, and
        updates the item's record in pretr_runs so https://tobiasrugger.github.io/readings/pretranslate/ shows it;
     4. stops at BUDGET translations for the day (site-wide count, the same one the boxes show) or at the
        translator's daily limit, or after ~5 minutes, and carries on at the next hourly run.
   Simple English is skipped (it needs the browser's Wiktionary helper); run it from a box when wanted.

   Functions you can run by hand:  setup (once)  ·  tryNow (one round now, any day)  ·  stopAll (remove the timer)
   ============================================================================================= */

var SUPA = 'https://lhmwtfyceilgndpygivj.supabase.co';
var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
var PROXY = 'https://script.google.com/macros/s/AKfycbwbFr3oopIITlxKDhI5wGhEZdomWc3tmB5ZSK6NpBVisPAz-CMA4uKiruXDkCEU3T0Q/exec';
var BUDGET = 1200;          // site-wide translations per Pacific day this script will go up to (leave room for class taps)
var MAX_MS = 5 * 60 * 1000; // Apps Script stops a run at 6 minutes; finish cleanly before that
var TZ = 'America/Los_Angeles';
var QUOTA = /too many times|quota|daily limit|limit exceeded|Service invoked/i;

function setup() {
  stopAll();
  ScriptApp.newTrigger('weekendRun').timeBased().everyHours(1).create();
  Logger.log('Timer set: weekendRun every hour (it only works on Saturdays and Sundays, Pacific time).');
}
function stopAll() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  Logger.log('All timers removed.');
}
function tryNow() { round_(true); }
function weekendRun() {
  var day = Utilities.formatDate(new Date(), TZ, 'u');   // 6 = Saturday, 7 = Sunday
  if (day !== '6' && day !== '7') return;
  round_(false);
}

/* ---------------- one round ---------------- */
function round_(manual) {
  var t0 = Date.now(), made = 0, failedTotal = 0, stopWhy = '', touched = [];
  var used = todayCount_();
  if (used >= BUDGET) { note_('Budget reached before starting (' + used + ' today).'); return; }
  var items = get_('/rest/v1/pretr_items?select=item_key,page,title,lines,hash,langs,lang_labels,auto&order=seen_at.desc&limit=500');
  var runs = {}; get_('/rest/v1/pretr_runs?select=*&limit=2000').forEach(function (r) { runs[r.item_key] = r; });
  outer:
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.auto === false || !it.lines || !it.lines.length) continue;
    var rec = runs[it.item_key] || null;
    var codes = (rec && rec.lang_codes && rec.lang_codes.length) ? rec.lang_codes : (it.langs || []);
    var labels = (rec && rec.lang_codes && rec.lang_codes.length) ? rec.langs : (it.lang_labels || codes);
    codes = codes.filter(function (c) { return c !== 'en-simple'; });
    if (!codes.length) continue;
    var lines = dedupe_(it.lines), total = lines.length * codes.length, saved = 0, failed = [], jobs = [];
    var known = {}; ((rec && rec.failed) || []).forEach(function (f) { known[f.lang + '|' + f.src] = f; });   // failed before: don't spend quota on them again
    codes.forEach(function (lg, li) {
      var have = haveSet_(lines, lg), label = labels[li] || lg;
      lines.forEach(function (l) {
        if (have[l.slug + '|' + l.src]) saved++;
        else if (known[label + '|' + l.src]) failed.push(known[label + '|' + l.src]);
        else jobs.push({ l: l, lg: lg, label: label });
      });
    });
    if (!jobs.length) {
      if (!rec || rec.hash !== it.hash || rec.done !== saved || rec.total !== total || rec.status !== 'complete') { putRun_(it, codes, labels, total, saved, failed, 'complete', 'weekend auto-translate'); }
      continue;
    }
    touched.push(it.title || it.item_key);
    var stopped = false;
    for (var j = 0; j < jobs.length; j++) {
      if (Date.now() - t0 > MAX_MS) { stopWhy = 'time'; stopped = true; break; }
      if (used + made >= BUDGET) { stopWhy = 'budget'; stopped = true; break; }
      var a = ask_(jobs[j].l, jobs[j].lg);
      if (a.quota) { stopWhy = 'daily limit reached'; stopped = true; break; }
      if (a.v && put_(jobs[j].l, jobs[j].lg, a.v)) { saved++; made++; }
      else { failed.push({ lang: jobs[j].label, src: jobs[j].l.src }); failedTotal++; }
      Utilities.sleep(80);
    }
    putRun_(it, codes, labels, total, saved, failed, stopped ? 'stopped' : 'complete', stopped && stopWhy === 'daily limit reached' ? 'daily limit reached' : 'weekend auto-translate');
    if (stopped) break outer;
  }
  var msg = (manual ? 'Manual round. ' : '') + made + ' translations saved' + (failedTotal ? ', ' + failedTotal + ' failed' : '') +
            (touched.length ? ' (' + touched.slice(0, 4).join('; ') + (touched.length > 4 ? '; …' : '') + ')' : '') +
            (stopWhy === 'budget' ? '. Stopped at the budget of ' + BUDGET + ' for today.' : stopWhy === 'daily limit reached' ? '. Stopped: the translator hit its daily limit.' : stopWhy === 'time' ? '. Will continue next hour.' : touched.length ? '. Everything switched on is done.' : '. Nothing was missing.');
  note_(msg);
  Logger.log(msg);
}

/* ---------------- helpers ---------------- */
function H_(pref) { var h = { apikey: KEY, Authorization: 'Bearer ' + KEY }; if (pref) h.Prefer = pref; return h; }
function get_(path) {
  var r = UrlFetchApp.fetch(SUPA + path, { headers: H_(), muteHttpExceptions: true });
  if (r.getResponseCode() >= 300) throw new Error('Supabase ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 200));
  return JSON.parse(r.getContentText() || '[]');
}
function post_(path, rows, pref) {
  var r = UrlFetchApp.fetch(SUPA + path, { method: 'post', contentType: 'application/json', headers: H_(pref), payload: JSON.stringify(rows), muteHttpExceptions: true });
  return r.getResponseCode() < 300;
}
function dedupe_(ls) { var seen = {}, out = []; ls.forEach(function (l) { if (!l || !l.src || !l.slug) return; var k = l.slug + '|' + l.src; if (!seen[k]) { seen[k] = 1; out.push(l); } }); return out; }
function haveSet_(lines, lg) {     // which of these lines are already saved in this language
  var have = {}, bySlug = {};
  lines.forEach(function (l) { (bySlug[l.slug] = bySlug[l.slug] || []).push(l.src); });
  Object.keys(bySlug).forEach(function (slug) {
    var srcs = bySlug[slug];
    for (var i = 0; i < srcs.length; i += 40) {
      var chunk = srcs.slice(i, i + 40).map(function (s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; }).join(',');
      try {
        get_('/rest/v1/song_tr?select=src&slug=eq.' + encodeURIComponent(slug) + '&lang=eq.' + encodeURIComponent(lg) + '&src=in.(' + encodeURIComponent(chunk) + ')&limit=1000')
          .forEach(function (r) { have[slug + '|' + r.src] = 1; });
      } catch (e) { /* treat as not saved */ }
    }
  });
  return have;
}
function ask_(line, lg) {
  var mode = line.mode || (String(line.src).trim().split(/\s+/).length <= 3 ? 'word' : 'sentence');
  var u = PROXY + '?action=translate&mode=' + mode + '&idiom=' + encodeURIComponent(line.src) + '&meaning=' + encodeURIComponent(line.meaning || '') + '&lang=' + encodeURIComponent(lg);
  try {
    var r = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true }), body = r.getContentText() || '', d = null;
    try { d = JSON.parse(body); } catch (e) {}
    if (d && d.translation) {
      var v = typeof d.translation === 'string' ? d.translation : (d.translation.equiv || d.translation.meaning || '');
      if (String(v).trim()) return { v: String(v).trim() };
    }
    return { fail: true, quota: QUOTA.test(d ? String(d.error || d.message || '') : body.slice(0, 400)) };
  } catch (e) {
    return { fail: true, quota: QUOTA.test(String(e)) };
  }
}
function put_(line, lg, v) {
  return post_('/rest/v1/song_tr?on_conflict=slug,lang,src', [{ slug: line.slug, lang: lg, src: line.src, equiv: v, meaning: '', note: 'weekend auto-translate' }], 'resolution=merge-duplicates,return=minimal');
}
function putRun_(it, codes, labels, total, done, failed, status, note) {
  var now = new Date().toISOString();
  post_('/rest/v1/pretr_runs?on_conflict=item_key', [{ item_key: it.item_key, page: it.page, langs: labels, lang_codes: codes, total: total, done: done,
    failed: failed, retried: false, hash: it.hash, status: status, note: note, started_at: now, updated_at: now }], 'resolution=merge-duplicates,return=minimal');
}
function note_(msg) {
  var now = new Date().toISOString();
  post_('/rest/v1/pretr_runs?on_conflict=item_key', [{ item_key: '__weekend__', page: '', langs: [], lang_codes: [], total: 0, done: 0, failed: [],
    retried: false, hash: '', status: 'complete', note: msg, started_at: now, updated_at: now }], 'resolution=merge-duplicates,return=minimal');
}
function pacMidnightISO_() {
  var ymd = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  var off = Utilities.formatDate(new Date(), TZ, 'XXX');      // e.g. -08:00
  return new Date(ymd + 'T00:00:00' + off).toISOString();
}
function countTable_(tbl) {
  var h = H_('count=exact'); h['Range-Unit'] = 'items'; h.Range = '0-0';
  var r = UrlFetchApp.fetch(SUPA + '/rest/v1/' + tbl + '?select=created_at&created_at=gte.' + encodeURIComponent(pacMidnightISO_()), { headers: h, muteHttpExceptions: true });
  var cr = r.getHeaders()['Content-Range'] || r.getHeaders()['content-range'] || '';
  var n = +(String(cr).split('/')[1] || NaN);
  return isNaN(n) ? 0 : n;
}
function todayCount_() { return countTable_('song_tr') + countTable_('news_translations'); }

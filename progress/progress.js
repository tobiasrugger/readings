/* readings/progress/progress.js — progress reports (T-535 Story Reel; T-536 any activities, Dec 2026)
 *
 * ONE card per student, drawn two ways from the same code so paper and screen match:
 *   mode 'print'  → the half sheet Mr. Toby prints (2 per letter page, cut in half)
 *   mode 'screen' → the same card at the top of Assignments (/readings/student/),
 *                   every box a link, plus a "Next:" line and a moving arrow
 *
 * A REPORT is a list of items. Built in: 'reel' (Story Reel, a grid of episode × part)
 * and 'landlady' (a list). Mr. Toby can make his own report from ANY activities on the
 * print page; those are saved in gal_settings key progress_sets.
 *
 * Item: { id, t: title, slugs: [gradebook slugs, best counts], href,
 *         test: [reel_tests keys: turned in = Done], lr: [landlady_responses guide_keys], lrSubmit: true = submitted counts as Done }
 *
 * Reads only (never writes student data): students, student_aliases, gradebook_best,
 * reel_tests, landlady_responses, activities, gal_settings.
 * gal_settings it writes (teacher page only): progress_reel (Story Reel boxes per period),
 * progress_cols (other reports: boxes per report per period), progress_sets (custom reports).
 *
 * Assignments (owner: student/ chat) would add, when Mr. Toby says so:
 *     <div id="galProgress"></div>
 *     <script src="/readings/progress/progress.js"></script>
 *     GAL_PROGRESS.mount(document.getElementById('galProgress'), email);
 */
(function () {
  'use strict';
  if (window.GAL_PROGRESS) return;

  var SUPA_URL = 'https://lhmwtfyceilgndpygivj.supabase.co';
  var SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
  var HOME = 'https://tobiasrugger.github.io/readings/student/';

  /* ---------- Story Reel (grid) ---------- */
  var EPISODES = [
    { n: 1, t: 'The New Student' },
    { n: 2, t: 'The Backpack' },
    { n: 3, t: 'What Class Do We Have Now?' },
    { n: 4, t: 'What’s for Lunch Today?' },
    { n: 5, t: 'Where Is Room 318?' }
  ];
  var KINDS = [
    { k: 'ep',   head: 'Watch the episode' },
    { k: 'prac', head: 'Practice check' },
    { k: 'test', head: 'Test' }
  ];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function item(n, k) {
    var e = 'ep' + pad(n), base = { n: n, k: k };
    if (k === 'ep')   return Object.assign(base, { id: e + '-ep',   t: 'Story Reel ' + n + ': watch the episode', slugs: ['reel-v2/' + e, 'reel/' + e], href: '/readings/reel-v2/' + e + '/' });
    if (k === 'prac') return Object.assign(base, { id: e + '-prac', t: 'Story Reel ' + n + ': practice check', slugs: ['reel-test/' + e + '-practice', 'reel-test/' + e], href: '/readings/reel-test/' + e + '/', test: [e + '-practice', e] });
    return               Object.assign(base, { id: e + '-test', t: 'Story Reel ' + n + ': test', slugs: ['reel-test/' + e + '-test'], href: '/readings/reel-test/' + e + '/?mode=test', test: [e + '-test'], inClass: true });
  }
  var REEL_ITEMS = [];
  EPISODES.forEach(function (ep) { KINDS.forEach(function (kd) { REEL_ITEMS.push(item(ep.n, kd.k)); }); });

  /* ---------- The Landlady (list) ---------- */
  function L(id, t, slugs, href, more) { return Object.assign({ id: id, t: t, slugs: slugs, href: href }, more || {}); }
  var LANDLADY_ITEMS = [
    L('ll-words', '12 words to know', ['vocab/landlady-1'], '/readings/vocab/landlady-1/'),
    L('ll-story', 'Read the story (all 4 parts)', ['landlady', 'landlady-easy', 'landlady-hard'], '/readings/landlady/', { lr: ['landlady', 'landlady_easy', 'landlady_hard'] }),
    L('ll-c1', 'Word challenge 1: The street', ['vocab/landlady-2'], '/readings/vocab/landlady-2/'),
    L('ll-c2', 'Word challenge 2: The landlady', ['vocab/landlady-3'], '/readings/vocab/landlady-3/'),
    L('ll-c3', 'Word challenge 3: The tea', ['vocab/landlady-4'], '/readings/vocab/landlady-4/'),
    L('ll-write', 'Writing Ladder', ['write/landlady'], '/readings/write/landlady/'),
    L('ll-places', 'Where will Billy sleep?', ['landlady/places'], '/readings/landlady/places/'),
    L('ll-rows', '12 words, one row each', ['landlady/words'], '/readings/landlady/words/'),
    L('ll-deep', 'Inside the words', ['vocab/landlady-deep'], '/readings/vocab/landlady-deep/'),
    L('ll-tea', 'Investigate the tea', ['landlady/investigate'], '/readings/landlady/investigate/'),
    L('ll-prac', 'Practice test', ['landlady/test-practice'], '/readings/landlady/test/?practice=1', { lr: ['landlady_test_practice'], lrSubmit: true }),
    L('ll-test', 'Test', ['landlady/test'], '/readings/landlady/test/', { lr: ['landlady_test'], lrSubmit: true, inClass: true })
  ];

  var BUILTIN = {
    reel: { key: 'reel', title: 'Story Reel', layout: 'grid', className: 'ELD 101', icon: 'clap', items: REEL_ITEMS },
    landlady: { key: 'landlady', title: 'The Landlady', layout: 'list', className: 'ELD 103', icon: 'cup', items: LANDLADY_ITEMS }
  };
  var CUSTOM = {};   // filled from gal_settings progress_sets by loadReports()
  function report(k) { return BUILTIN[k] || CUSTOM[k] || BUILTIN.reel; }
  function itemsOf(rep) { return rep.items; }
  function find(rep, id) { var a = itemsOf(rep); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function slugsOf(rep) { var s = []; itemsOf(rep).forEach(function (it) { s = s.concat(it.slugs || []); }); return s; }
  function lrKeysOf(rep) { var s = []; itemsOf(rep).forEach(function (it) { s = s.concat(it.lr || []); }); return s; }
  function hasTests(rep) { return itemsOf(rep).some(function (it) { return it.test && it.test.length; }); }

  /* ---------- status words (easy English + the student's language) ---------- */
  var DONE_AT = 90, ALMOST_AT = 60;          // percent; a turned-in check or test is Done whatever its score
  var STATUS = {
    done:   { en: 'Done',           mark: '✓' },
    almost: { en: 'Almost done',    mark: '◑' },
    finish: { en: 'Need to finish', mark: '○' },
    none:   { en: 'Not started',    mark: '' }
  };
  var TR = {   /* home_language → done / almost / finish / none */
    es: ['Terminado', 'Casi terminado', 'Tienes que terminar', 'No empezado'],
    zh: ['完成', '快完成了', '需要完成', '还没开始'],
    yue: ['完成', '快完成了', '需要完成', '還沒開始'],
    ar: ['تم', 'على وشك الانتهاء', 'يجب أن تكمل', 'لم تبدأ'],
    vi: ['Xong', 'Gần xong', 'Cần làm xong', 'Chưa bắt đầu'],
    th: ['เสร็จแล้ว', 'เกือบเสร็จ', 'ต้องทำให้เสร็จ', 'ยังไม่ได้เริ่ม'],
    ne: ['सकियो', 'लगभग सकियो', 'सक्नु पर्छ', 'सुरु गरेको छैन']
  };
  function langCode(name) {
    var s = String(name || '').toLowerCase();
    if (/spanish|espa|^es/.test(s)) return 'es';
    if (/cantonese|yue/.test(s)) return 'yue';
    if (/mandarin|chinese|^zh/.test(s)) return 'zh';
    if (/arabic|darija|^ar/.test(s)) return 'ar';
    if (/vietnam|^vi/.test(s)) return 'vi';
    if (/thai|^th/.test(s)) return 'th';
    if (/nepal|^ne/.test(s)) return 'ne';
    return '';
  }
  var ORDER = ['done', 'almost', 'finish', 'none'];
  function word(st, lang) { var t = TR[lang]; return t ? t[ORDER.indexOf(st)] : ''; }

  /* the Synergy 0–4 scale, same table as grade04.js */
  var BANDS = [[95, 4.5], [76, 4], [56, 3], [36, 2], [15, 1], [0, 0]];
  function band(pct) {
    if (pct == null || isNaN(pct)) return null;
    pct = Math.round(+pct);
    for (var i = 0; i < BANDS.length; i++) if (pct >= BANDS[i][0]) return BANDS[i][1];
    return 0;
  }
  function bandOf(p) { return (window.GAL04 && GAL04.band) ? GAL04.band(p) : band(p); }

  /* ---------- data ---------- */
  function H() { return { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY }; }
  function getAll(path) {
    var out = [], size = 1000;
    function page(from) {
      return fetch(SUPA_URL + '/rest/v1/' + path, { headers: Object.assign(H(), { Range: from + '-' + (from + size - 1), 'Range-Unit': 'items' }) })
        .then(function (r) { if (!r.ok) throw new Error(path.split('?')[0] + ' ' + r.status); return r.json(); })
        .then(function (rows) { out = out.concat(rows || []); return rows && rows.length === size ? page(from + size) : out; });
    }
    return page(0);
  }
  function soft(p) { return p.catch(function () { return []; }); }
  function key(e) { return String(e == null ? '' : e).trim().toLowerCase().split('@')[0].replace(/\s+/g, ''); }   // = GAL.key
  function per(v) { var m = String(v == null ? '' : v).match(/[1-7]/); return m ? m[0] : ''; }
  function inList(a) { return 'in.(' + a.map(function (s) { return encodeURIComponent('"' + s + '"'); }).join(',') + ')'; }

  /* every box for one student: { itemId: {pct, st, mark, turned} } */
  function score(rep, ix, uname) {
    var mine = ix.cellsBy[uname] || {}, tests = ix.testsBy[uname] || {}, lr = ix.lrBy[uname] || {}, out = {};
    itemsOf(rep).forEach(function (it) {
      var best = null, turned = false, touched = false;
      (it.slugs || []).forEach(function (s) { var c = mine[s]; if (c && c.pct != null && (best == null || +c.pct > best)) best = +c.pct; });
      (it.test || []).forEach(function (k) { if (k in tests) touched = true; if (tests[k]) turned = true; });
      (it.lr || []).forEach(function (k) {
        var r = lr[k]; if (!r) return; touched = true;
        if (r.pct != null && (best == null || r.pct > best)) best = r.pct;
        if (it.lrSubmit && r.submitted) turned = true;
      });
      var st;
      if (turned || (best != null && best >= DONE_AT)) st = 'done';
      else if (best != null && best >= ALMOST_AT) st = 'almost';
      else if (best != null || touched) st = 'finish';
      else st = 'none';
      out[it.id] = { pct: best, st: st, mark: best == null ? null : bandOf(best), turned: turned };
    });
    return out;
  }
  function index(aliasRows, cellRows, testRows, lrRows) {
    var ALIAS = {};
    (aliasRows || []).forEach(function (a) { var f = key(a.alias_email), t = key(a.email); if (f && t && f !== t) ALIAS[f] = t; });
    function canon(e) { var k = key(e); return ALIAS[k] || k; }
    var cellsBy = {}, testsBy = {}, lrBy = {};
    (cellRows || []).forEach(function (c) {
      var u = canon(c.email), m = cellsBy[u] = cellsBy[u] || {};
      var pct = c.pct != null ? +c.pct : (c.max_score ? 100 * c.score / c.max_score : null);
      if (!m[c.slug] || (pct != null && pct > (m[c.slug].pct == null ? -1 : m[c.slug].pct))) m[c.slug] = { pct: pct };
    });
    (testRows || []).forEach(function (r) {
      if (!r.test_key) return;
      var u = canon(r.email), m = testsBy[u] = testsBy[u] || {};
      var sc = r.scores || {}, secs = Object.keys(sc).filter(function (k) { return sc[k] && typeof sc[k] === 'object' && 'total' in sc[k]; });
      var allParts = secs.length > 0 && secs.every(function (k) { return (sc[k].done || 0) >= (sc[k].total || 0); });
      m[r.test_key] = m[r.test_key] || !!(r.turned_in || allParts);
    });
    (lrRows || []).forEach(function (r) {
      var u = canon(r.email), m = lrBy[u] = lrBy[u] || {};
      var pct = r.total ? Math.round(100 * (r.answered || 0) / r.total) : null;
      var cur = m[r.guide_key] || { pct: null, submitted: false };
      if (pct != null && (cur.pct == null || pct > cur.pct)) cur.pct = pct;
      cur.submitted = cur.submitted || !!r.submitted;
      m[r.guide_key] = cur;
    });
    return { canon: canon, cellsBy: cellsBy, testsBy: testsBy, lrBy: lrBy };
  }
  function fetchScores(rep, emailFilter) {
    var ef = emailFilter ? 'email=' + emailFilter + '&' : '';
    var slugs = slugsOf(rep), lrk = lrKeysOf(rep);
    return Promise.all([
      slugs.length ? getAll('gradebook_best?' + ef + 'select=email,slug,score,max_score,pct&slug=' + inList(slugs)) : Promise.resolve([]),
      hasTests(rep) ? soft(getAll('reel_tests?' + ef + 'select=email,test_key,turned_in,scores')) : Promise.resolve([]),
      lrk.length ? soft(getAll('landlady_responses?' + ef + 'select=email,guide_key,answered,total,submitted&guide_key=' + inList(lrk))) : Promise.resolve([])
    ]);
  }

  /* ---------- settings ---------- */
  function readSetting(k, dflt) {
    return soft(getAll('gal_settings?key=eq.' + k + '&select=value')).then(function (r) { var v = r && r[0] && r[0].value; return v || dflt; });
  }
  function writeSetting(k, v) {
    return fetch(SUPA_URL + '/rest/v1/gal_settings?on_conflict=key', {
      method: 'POST', headers: Object.assign(H(), { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify([{ key: k, value: v, updated_at: new Date().toISOString() }])
    }).then(function (r) { if (!r.ok) throw new Error('save ' + r.status); });
  }
  /* which boxes a period sees: { periods: { '3': [ids] } } per report */
  function loadCols(repKey) {
    if (repKey === 'reel') return readSetting('progress_reel', { periods: {} }).then(function (v) { return v.periods || {}; });
    return readSetting('progress_cols', {}).then(function (v) { return (v[repKey] && v[repKey].periods) || {}; });
  }
  function saveCols(repKey, period, ids) {
    if (repKey === 'reel') return readSetting('progress_reel', { periods: {} }).then(function (v) { v.periods = v.periods || {}; v.periods[period] = ids; return writeSetting('progress_reel', v); });
    return readSetting('progress_cols', {}).then(function (v) { v[repKey] = v[repKey] || { periods: {} }; v[repKey].periods[period] = ids; return writeSetting('progress_cols', v); });
  }
  /* custom reports: { <key>: {title, className, items:[{id,t,slugs,href}]} } */
  function loadReports() {
    return readSetting('progress_sets', {}).then(function (v) {
      CUSTOM = {};
      Object.keys(v || {}).forEach(function (k) {
        var r = v[k]; if (!r || !r.items || !r.items.length) return;
        CUSTOM[k] = { key: k, title: r.title || k, layout: 'list', className: r.className || '', icon: 'star', custom: true, items: r.items };
      });
      return CUSTOM;
    });
  }
  function saveReport(k, rep) {
    return readSetting('progress_sets', {}).then(function (v) {
      v = v || {}; if (rep) v[k] = { title: rep.title, className: rep.className, items: rep.items }; else delete v[k];
      return writeSetting('progress_sets', v);
    }).then(loadReports);
  }
  /* every activity the gradebook knows, for building a report */
  function loadActivities() {
    return soft(getAll('activities?select=slug,title,unit,course,url,sort_order&order=sort_order.asc'));
  }

  /* ---------- loading ---------- */
  /* A report Mr. Toby built himself: every item he picked. Built-in reports: what someone in the period started; nothing started yet → everything. */
  function defaultCols(rep, used) {
    var all = itemsOf(rep).map(function (it) { return it.id; });
    if (rep.custom) return all;
    var some = all.filter(function (id) { return used[id]; });
    return some.length ? some : all;
  }
  /* A whole period, for the print page */
  function loadPeriod(period, repKey) {
    var rep = report(repKey || 'reel');
    return Promise.all([
      getAll('students?select=email,first_name,last_name,name,period,roster_order,kind,home_language'),
      soft(getAll('student_aliases?select=alias_email,email')),
      fetchScores(rep),
      loadCols(rep.key)
    ]).then(function (r) {
      var ix = index(r[1], r[2][0], r[2][1], r[2][2]);
      var by = {};
      (r[0] || []).forEach(function (s) {
        if (per(s.period) !== String(period)) return;
        if (/^(test|teacher|ta)$/i.test(String(s.kind || ''))) return;
        var u = ix.canon(s.email), cur = by[u] || { username: u, email: s.email };
        ['first_name', 'last_name', 'name', 'roster_order', 'home_language'].forEach(function (k) { if (s[k] != null && s[k] !== '' && (cur[k] == null || cur[k] === '')) cur[k] = s[k]; });
        by[u] = cur;
      });
      var students = Object.keys(by).map(function (u) { var s = by[u]; s.boxes = score(rep, ix, u); return s; });
      students.sort(function (a, b) {
        var ra = a.roster_order, rb = b.roster_order;
        var ha = ra != null && ra !== '', hb = rb != null && rb !== '';
        if (ha && hb) return ra - rb; if (ha) return -1; if (hb) return 1;
        return String(a.last_name || a.name || '').localeCompare(String(b.last_name || b.name || ''));
      });
      var used = {};
      students.forEach(function (s) { itemsOf(rep).forEach(function (it) { if (s.boxes[it.id].st !== 'none') used[it.id] = (used[it.id] || 0) + 1; }); });
      var saved = (r[3][String(period)] || []).filter(function (id) { return find(rep, id); });
      return { report: rep, students: students, used: used, savedCols: saved.length > 0, cols: saved.length ? saved : defaultCols(rep, used) };
    });
  }

  /* One student, for Assignments (Story Reel unless repKey given) */
  function loadOne(email, repKey) {
    var rep = report(repKey || 'reel');
    var lp = key(email);
    return soft(getAll('student_aliases?or=(alias_email.like.' + encodeURIComponent(lp + '@*') + ',email.like.' + encodeURIComponent(lp + '@*') + ')&select=alias_email,email')).then(function (al) {
      var names = {}; names[lp] = 1;
      (al || []).forEach(function (a) { names[key(a.alias_email)] = 1; names[key(a.email)] = 1; });
      var mails = []; Object.keys(names).forEach(function (n) { mails.push(n + '@s.sfusd.edu', n + '@sfusd.edu'); });
      var em = 'in.(' + mails.map(encodeURIComponent).join(',') + ')';
      return Promise.all([
        getAll('students?email=' + em + '&select=email,first_name,last_name,name,period,home_language'),
        fetchScores(rep, em),
        loadCols(rep.key)
      ]).then(function (r) {
        var aliasAll = Object.keys(names).map(function (n) { return { alias_email: n + '@x', email: lp + '@x' }; });
        var ix = index(aliasAll, r[1][0], r[1][1], r[1][2]);
        var s = {}; (r[0] || []).forEach(function (row) { for (var k in row) if (row[k] != null && row[k] !== '' && s[k] == null) s[k] = row[k]; });
        s.username = lp; s.email = s.email || email;
        s.boxes = score(rep, ix, lp);
        var p = per(s.period), saved = p && r[2][p];
        var cols = saved && saved.length ? saved : itemsOf(rep).filter(function (it) { return rep.layout !== 'grid' || s.boxes[it.id].st !== 'none' || it.k === 'ep'; }).map(function (it) { return it.id; });
        return { report: rep, student: s, cols: cols, period: p };
      });
    });
  }

  /* ---------- drawing ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fullName(s) { return ((s.first_name || '') + ' ' + (s.last_name || '')).trim() || s.name || s.username || ''; }

  var ICONS = {
    clap: '<svg class="gp-ic" viewBox="0 0 64 52" aria-hidden="true"><rect x="4" y="18" width="56" height="30" rx="3" fill="#2b3a33" stroke="#111" stroke-width="2"/>' +
      '<rect x="9" y="23" width="46" height="20" rx="2" fill="#f4f2ec"/><path d="M14 28h26M14 33h34M14 38h20" stroke="#8a918d" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g transform="rotate(-14 6 16)"><rect x="4" y="7" width="56" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="2"/>' +
      '<path d="M10 7l6 10M22 7l6 10M34 7l6 10M46 7l6 10" stroke="#111" stroke-width="4"/></g><circle cx="7" cy="18" r="2.4" fill="#e8a33a" stroke="#111" stroke-width="1.2"/></svg>',
    /* a steaming teacup on a saucer (The Landlady) */
    cup: '<svg class="gp-ic" viewBox="0 0 64 52" aria-hidden="true"><path d="M22 4c-3 4 3 6 0 10M30 3c-3 4 3 6 0 10M38 4c-3 4 3 6 0 10" stroke="#8a918d" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="45" rx="26" ry="5" fill="#e7ddd0" stroke="#3a2a1c" stroke-width="2"/>' +
      '<path d="M10 18h40l-4 20q-2 6-8 6H22q-6 0-8-6z" fill="#fff" stroke="#3a2a1c" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M50 22q10 0 9 8t-12 7" fill="none" stroke="#3a2a1c" stroke-width="2.4"/>' +
      '<path d="M15 26h30" stroke="#c1462c" stroke-width="2.4"/><circle cx="22" cy="33" r="2" fill="#5c8a5a"/><circle cx="30" cy="35" r="2" fill="#c1462c"/><circle cx="38" cy="33" r="2" fill="#5c8a5a"/>' +
      '<ellipse cx="30" cy="18" rx="20" ry="3" fill="#a5672c" stroke="#3a2a1c" stroke-width="1.6"/></svg>',
    star: '<svg class="gp-ic" viewBox="0 0 64 52" aria-hidden="true"><rect x="8" y="6" width="44" height="42" rx="4" fill="#fff" stroke="#26302b" stroke-width="2.2"/>' +
      '<path d="M16 16h18M16 25h26M16 34h22" stroke="#8a918d" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M50 30l3.5 7 7.5 1-5.5 5 1.4 7.5L50 47l-6.9 3.5 1.4-7.5-5.5-5 7.5-1z" fill="#e8a33a" stroke="#6b4a10" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };
  var LION = '<svg class="gp-lion" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#d98b2b" stroke="#6b3d10" stroke-width="1.6"/>' +
    '<circle cx="20" cy="21" r="11" fill="#f2c46b" stroke="#6b3d10" stroke-width="1.4"/><circle cx="16" cy="19" r="1.6" fill="#222"/><circle cx="24" cy="19" r="1.6" fill="#222"/>' +
    '<path d="M18 24h4l-2 2.2z" fill="#5a2c0c"/><path d="M17 27.5q3 2 6 0" stroke="#5a2c0c" stroke-width="1.3" fill="none"/></svg>';
  var QR = (function () {
    var d = 'M1 1h7v1h-7zM10 1h1v1h-1zM12 1h3v1h-3zM17 1h8v1h-8zM27 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM10 2h3v1h-3zM14 2h5v1h-5zM22 2h2v1h-2zM27 2h1v1h-1zM33 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM18 3h6v1h-6zM25 3h1v1h-1zM27 3h1v1h-1zM29 3h3v1h-3zM33 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h1v1h-1zM12 4h2v1h-2zM15 4h1v1h-1zM17 4h1v1h-1zM20 4h2v1h-2zM23 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM29 4h3v1h-3zM33 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM27 5h1v1h-1zM29 5h3v1h-3zM33 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM14 6h5v1h-5zM21 6h1v1h-1zM25 6h1v1h-1zM27 6h1v1h-1zM33 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM25 7h1v1h-1zM27 7h7v1h-7zM9 8h1v1h-1zM15 8h2v1h-2zM22 8h2v1h-2zM1 9h1v1h-1zM3 9h5v1h-5zM10 9h1v1h-1zM13 9h2v1h-2zM16 9h1v1h-1zM18 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM27 9h5v1h-5zM1 10h1v1h-1zM3 10h1v1h-1zM9 10h3v1h-3zM13 10h1v1h-1zM17 10h1v1h-1zM19 10h2v1h-2zM23 10h2v1h-2zM27 10h2v1h-2zM30 10h2v1h-2zM33 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM6 11h2v1h-2zM10 11h3v1h-3zM16 11h1v1h-1zM19 11h1v1h-1zM23 11h1v1h-1zM29 11h1v1h-1zM31 11h2v1h-2zM1 12h1v1h-1zM3 12h4v1h-4zM8 12h1v1h-1zM10 12h1v1h-1zM12 12h2v1h-2zM15 12h1v1h-1zM17 12h1v1h-1zM20 12h1v1h-1zM22 12h1v1h-1zM25 12h3v1h-3zM29 12h4v1h-4zM1 13h2v1h-2zM7 13h3v1h-3zM19 13h1v1h-1zM23 13h3v1h-3zM29 13h2v1h-2zM32 13h1v1h-1zM1 14h1v1h-1zM3 14h2v1h-2zM8 14h4v1h-4zM13 14h6v1h-6zM21 14h4v1h-4zM27 14h1v1h-1zM31 14h3v1h-3zM3 15h3v1h-3zM7 15h1v1h-1zM9 15h2v1h-2zM12 15h2v1h-2zM19 15h2v1h-2zM26 15h2v1h-2zM29 15h4v1h-4zM1 16h1v1h-1zM4 16h2v1h-2zM13 16h1v1h-1zM15 16h1v1h-1zM17 16h1v1h-1zM20 16h3v1h-3zM26 16h2v1h-2zM30 16h2v1h-2zM1 17h1v1h-1zM5 17h6v1h-6zM13 17h1v1h-1zM18 17h1v1h-1zM20 17h2v1h-2zM23 17h1v1h-1zM25 17h2v1h-2zM28 17h2v1h-2zM33 17h1v1h-1zM1 18h1v1h-1zM5 18h2v1h-2zM8 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM20 18h5v1h-5zM26 18h3v1h-3zM30 18h2v1h-2zM33 18h1v1h-1zM1 19h1v1h-1zM3 19h2v1h-2zM6 19h2v1h-2zM10 19h1v1h-1zM12 19h3v1h-3zM16 19h1v1h-1zM18 19h1v1h-1zM21 19h3v1h-3zM25 19h5v1h-5zM31 19h2v1h-2zM2 20h1v1h-1zM5 20h2v1h-2zM8 20h1v1h-1zM10 20h6v1h-6zM18 20h2v1h-2zM21 20h2v1h-2zM24 20h8v1h-8zM33 20h1v1h-1zM2 21h3v1h-3zM7 21h4v1h-4zM12 21h2v1h-2zM15 21h3v1h-3zM21 21h1v1h-1zM26 21h1v1h-1zM28 21h3v1h-3zM1 22h2v1h-2zM4 22h2v1h-2zM10 22h2v1h-2zM13 22h4v1h-4zM19 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM26 22h2v1h-2zM30 22h2v1h-2zM33 22h1v1h-1zM1 23h1v1h-1zM6 23h2v1h-2zM9 23h2v1h-2zM12 23h1v1h-1zM14 23h4v1h-4zM21 23h3v1h-3zM25 23h2v1h-2zM28 23h2v1h-2zM31 23h2v1h-2zM1 24h1v1h-1zM5 24h1v1h-1zM8 24h4v1h-4zM14 24h1v1h-1zM16 24h1v1h-1zM19 24h1v1h-1zM22 24h2v1h-2zM29 24h3v1h-3zM1 25h1v1h-1zM3 25h2v1h-2zM7 25h1v1h-1zM9 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM23 25h1v1h-1zM25 25h5v1h-5zM9 26h1v1h-1zM11 26h2v1h-2zM17 26h1v1h-1zM19 26h3v1h-3zM25 26h1v1h-1zM29 26h1v1h-1zM31 26h3v1h-3zM1 27h7v1h-7zM11 27h1v1h-1zM15 27h3v1h-3zM19 27h1v1h-1zM21 27h1v1h-1zM23 27h3v1h-3zM27 27h1v1h-1zM29 27h1v1h-1zM31 27h2v1h-2zM1 28h1v1h-1zM7 28h1v1h-1zM9 28h2v1h-2zM15 28h3v1h-3zM20 28h6v1h-6zM29 28h5v1h-5zM1 29h1v1h-1zM3 29h3v1h-3zM7 29h1v1h-1zM9 29h6v1h-6zM16 29h1v1h-1zM19 29h1v1h-1zM22 29h1v1h-1zM25 29h6v1h-6zM32 29h2v1h-2zM1 30h1v1h-1zM3 30h3v1h-3zM7 30h1v1h-1zM9 30h1v1h-1zM11 30h1v1h-1zM13 30h2v1h-2zM16 30h3v1h-3zM21 30h2v1h-2zM24 30h1v1h-1zM26 30h1v1h-1zM29 30h1v1h-1zM32 30h2v1h-2zM1 31h1v1h-1zM3 31h3v1h-3zM7 31h1v1h-1zM9 31h2v1h-2zM12 31h4v1h-4zM19 31h2v1h-2zM23 31h2v1h-2zM27 31h2v1h-2zM30 31h2v1h-2zM1 32h1v1h-1zM7 32h1v1h-1zM11 32h3v1h-3zM17 32h1v1h-1zM19 32h6v1h-6zM29 32h3v1h-3zM1 33h7v1h-7zM9 33h2v1h-2zM15 33h1v1h-1zM17 33h2v1h-2zM20 33h1v1h-1zM23 33h6v1h-6zM32 33h1v1h-1z', n = 35;
    return '<svg class="gp-qr" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR code to the Assignments page"><rect width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  })();
  var ARROW = '<svg class="gp-arrow" viewBox="0 0 48 30" aria-hidden="true"><path d="M3 15h30" stroke="#1F7A4D" stroke-width="6" stroke-linecap="round"/><path d="M28 4l16 11-16 11z" fill="#1F7A4D" stroke="#0f3d27" stroke-width="2" stroke-linejoin="round"/></svg>';

  function summary(s, cols, rep) {
    var done = 0, marks = 0, n = 0;
    cols.forEach(function (id) { var b = s.boxes[id]; if (!b) return; n++; if (b.st === 'done') done++; marks += (b.mark == null ? 0 : b.mark); });
    return { done: done, n: n, avg: n ? Math.round(10 * marks / n) / 10 : null, next: cols.filter(function (id) { return s.boxes[id] && s.boxes[id].st !== 'done' && !(rep && find(rep, id) && find(rep, id).inClass); })[0] || null };
  }
  function cellInner(b, lang) {
    var st = STATUS[b.st], tw = word(b.st, lang);
    return '<span class="gp-box">' + st.mark + '</span><span class="gp-st"><b>' + st.en + '</b>' + (tw ? '<i' + (lang === 'ar' ? ' dir="rtl"' : '') + '>' + esc(tw) + '</i>' : '') + '</span>' +
      '<span class="gp-mark">' + (b.mark == null ? '' : String(b.mark) + '<small>/4</small>') + '</span>';
  }
  /* A test (inClass) is never a link for students: Mr. Toby gives it in class. */
  function wrapCell(inner, it, mode, isNext) {
    if (mode === 'screen' && it.inClass) return '<div class="gp-in gp-inclass" title="Mr. Toby gives this in class">' + inner + '<span class="gp-ic-note">in class</span></div>';
    return mode === 'screen'
      ? '<a class="gp-in" href="' + esc(it.href) + '" title="' + esc(it.t) + '">' + (isNext ? ARROW : '') + inner + '</a>'
      : '<div class="gp-in">' + inner + '</div>';
  }

  /* opts: {mode:'print'|'screen', cols:[ids], className, period, date, report} */
  function card(s, opts) {
    var rep = opts.report || report('reel');
    var mode = opts.mode || 'print', cols = (opts.cols || itemsOf(rep).map(function (i) { return i.id; })).filter(function (id) { return find(rep, id); });
    var lang = langCode(s.home_language), sum = summary(s, cols, rep);
    var h = '<div class="gp-card gp-' + mode + '" data-user="' + esc(s.username) + '">';
    h += '<div class="gp-head"><div class="gp-class">' + LION + '<span>' + esc(opts.className == null ? rep.className : opts.className) + (opts.period ? ' · Period ' + esc(opts.period) : '') + ' · Mr. Toby · Galileo Academy</span></div>' +
      '<div class="gp-date">' + esc(opts.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })) + '</div></div>';
    h += '<div class="gp-top">' + (ICONS[rep.icon] || ICONS.star) + '<div class="gp-who"><div class="gp-title">' + esc(rep.title) + ' Progress Report</div><div class="gp-name">' + esc(fullName(s)) + '</div></div>' +
      '<div class="gp-sum"><div class="gp-big">' + (sum.avg == null ? '—' : sum.avg) + '<small> / 4</small></div><div class="gp-sl">grade so far</div></div>' +
      '<div class="gp-sum"><div class="gp-big">' + sum.done + '<small> of ' + sum.n + '</small></div><div class="gp-sl">done</div></div></div>';
    if (mode === 'screen') {
      h += sum.next
        ? '<div class="gp-next">Next: <a href="' + esc(find(rep, sum.next).href) + '">' + esc(find(rep, sum.next).t) + '</a></div>'
        : '<div class="gp-next gp-alldone">You finished every box. ✓</div>';
    }
    if (rep.layout === 'grid') {
      var kinds = KINDS.filter(function (kd) { return cols.some(function (id) { return find(rep, id).k === kd.k; }); });
      var eps = EPISODES.filter(function (ep) { return cols.some(function (id) { return find(rep, id).n === ep.n; }); });
      h += '<table class="gp-grid"><thead><tr><th></th>' + kinds.map(function (kd) { return '<th>' + esc(kd.head) + '</th>'; }).join('') + '</tr></thead><tbody>';
      eps.forEach(function (ep) {
        var epLab = '<b>Story Reel ' + ep.n + '</b><span>' + esc(ep.t) + '</span>';
        h += '<tr><th class="gp-ep">' + (mode === 'screen' ? '<a class="gp-lnk" href="' + esc(item(ep.n, 'ep').href) + '">' + epLab + '</a>' : epLab) + '</th>';
        kinds.forEach(function (kd) {
          var it = item(ep.n, kd.k);
          if (cols.indexOf(it.id) < 0) { h += '<td class="gp-off"></td>'; return; }
          var b = s.boxes[it.id], nx = it.id === sum.next && mode === 'screen';
          h += '<td class="gp-c gp-' + b.st + (nx ? ' gp-isnext' : '') + '">' + wrapCell(cellInner(b, lang), it, mode, nx) + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody></table>';
    } else {
      /* list: one row per assignment; two columns when there are many */
      var two = cols.length > 7;
      h += '<div class="gp-list' + (two ? ' gp-two' : '') + '">';
      cols.forEach(function (id, i) {
        var it = find(rep, id), b = s.boxes[id], nx = id === sum.next && mode === 'screen';
        h += '<div class="gp-row gp-c gp-' + b.st + (nx ? ' gp-isnext' : '') + '"><span class="gp-num">' + (i + 1) + '</span>' + (mode === 'screen' && !it.inClass ? '<a class="gp-task gp-lnk" href="' + esc(it.href) + '">' + esc(it.t) + '</a>' : '<span class="gp-task">' + esc(it.t) + '</span>') +
          wrapCell(cellInner(b, lang), it, mode, nx) + '</div>';
      });
      h += '</div>';
    }
    if (mode === 'print') {
      h += '<div class="gp-foot">' + QR + '<div class="gp-scan"><b>Scan me → your Assignments page.</b> Sign in, then finish every box with no ✓.<br>' +
        '<span class="gp-url">tobiasrugger.github.io/readings/student/</span></div>' +
        '<div class="gp-key"><span><span class="gp-box">✓</span> Done</span><span><span class="gp-box">◑</span> Almost done</span><span><span class="gp-box">○</span> Need to finish</span><span><span class="gp-box"></span> Not started</span>' +
        '<span class="gp-keyg">Grade: 4 = great · 3 = good · 2 = OK · 1 = started</span></div></div>';
    }
    return h + '</div>';
  }

  var CSS = [
    '.gp-card{font-family:Nunito,system-ui,sans-serif;color:#1d2320;background:#fff;border:2px solid #26302b;border-radius:12px;box-sizing:border-box}',
    '.gp-card *{box-sizing:border-box}',
    '.gp-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #26302b;padding:4px 10px;font-weight:800;font-size:12.5px;background:#e7f0ec;border-radius:10px 10px 0 0}',
    '.gp-class{display:flex;align-items:center;gap:6px}.gp-lion{width:20px;height:20px}',
    '.gp-top{display:flex;align-items:center;gap:12px;padding:6px 10px 4px}',
    '.gp-ic{width:48px;height:40px;flex:none}',
    '.gp-who{flex:1;min-width:0}.gp-title{font-weight:900;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#1F4D3D}',
    '.gp-name{font-weight:900;font-size:24px;line-height:1.1}',
    '.gp-sum{border:2px solid #26302b;border-radius:10px;padding:2px 10px;text-align:center;min-width:86px}',
    '.gp-big{font-weight:900;font-size:24px;line-height:1.1}.gp-big small{font-size:13px;color:#56605b}.gp-sl{font-size:11px;font-weight:800;color:#56605b;text-transform:uppercase}',
    '.gp-grid{width:calc(100% - 20px);margin:2px 10px 4px;border-collapse:collapse;table-layout:fixed}',
    '.gp-grid thead th{font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:.03em;color:#26302b;border-bottom:2px solid #26302b;padding:2px 4px;text-align:left}',
    '.gp-grid thead th:first-child{width:28%}',
    '.gp-ep{text-align:left;padding:2px 4px;border-bottom:1.5px solid #9aa39e;font-size:13px;vertical-align:middle}.gp-ep b{display:block;font-weight:900}.gp-ep span{display:block;font-weight:600;font-size:11px;color:#56605b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.gp-grid .gp-c,.gp-off{border:1.5px solid #9aa39e;padding:0;vertical-align:middle}',
    '.gp-in{display:flex;align-items:center;gap:6px;padding:3px 6px;min-height:34px;position:relative;color:inherit;text-decoration:none}',
    '.gp-list{margin:2px 10px 4px;display:grid;grid-template-columns:1fr;gap:3px}',
    '.gp-list.gp-two{grid-template-columns:1fr 1fr;column-gap:8px}',
    '.gp-row{display:flex;align-items:center;border:1.5px solid #9aa39e;border-radius:6px;min-height:30px}',
    '.gp-row .gp-in{flex:none;width:52%;min-height:28px;padding:2px 6px;border-left:1.5px solid #9aa39e}',
    '.gp-list:not(.gp-two) .gp-row .gp-in{width:42%}',
    '.gp-num{flex:none;width:20px;text-align:center;font-weight:900;font-size:12px;color:#56605b}',
    '.gp-task{flex:1;min-width:0;font-weight:800;font-size:12.5px;line-height:1.1;padding:2px 4px}',
    '.gp-box{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border:2px solid #26302b;border-radius:4px;font-weight:900;font-size:15px;line-height:1;flex:none;background:#fff}',
    '.gp-st{flex:1;min-width:0;line-height:1.05}.gp-st b{display:block;font-size:12.5px;font-weight:900}.gp-st i{display:block;font-style:normal;font-size:11px;color:#56605b}',
    '.gp-mark{font-weight:900;font-size:17px;white-space:nowrap}.gp-mark small{font-size:10px;color:#56605b}',
    '.gp-two .gp-st b{font-size:11.5px}.gp-two .gp-mark{font-size:15px}.gp-two .gp-box{width:17px;height:17px;font-size:12px}',
    '.gp-done{background:#dff2e6}.gp-done .gp-box{background:#1f7a4d;border-color:#1f7a4d;color:#fff}',
    '.gp-almost{background:#fdf0d5}.gp-finish{background:#fff}.gp-finish .gp-st b{text-decoration:underline}',
    '.gp-none .gp-st b{color:#56605b}.gp-off{background:repeating-linear-gradient(45deg,#fff,#fff 5px,#eee 5px,#eee 7px)}',
    '.gp-foot{display:flex;align-items:center;gap:10px;border-top:2px solid #26302b;padding:5px 10px}',
    '.gp-qr{width:72px;height:72px;flex:none}',
    '.gp-scan{flex:1;font-size:13px;line-height:1.25}.gp-url{font-size:11px;color:#56605b}',
    '.gp-key{display:flex;flex-wrap:wrap;gap:2px 10px;width:250px;font-size:11.5px;font-weight:800}.gp-key>span{display:flex;align-items:center;gap:4px}.gp-key .gp-box{width:15px;height:15px;font-size:11px}',
    '.gp-key .gp-keyg{width:100%;font-weight:700;color:#56605b}',
    '.gp-screen{box-shadow:0 3px 0 rgba(0,0,0,.18);margin:0 0 16px}',
    '.gp-screen .gp-in{min-height:44px;cursor:pointer}.gp-screen .gp-in:hover{outline:3px solid #1F4D3D;outline-offset:-3px}',
    /* T-536: on screen, unfinished statuses look like links (blue, underlined); item names are black underlined links */
    '.gp-screen .gp-almost .gp-st b,.gp-screen .gp-finish .gp-st b,.gp-screen .gp-none .gp-st b{color:#1a56b8;text-decoration:underline;text-underline-offset:2px}',
    '.gp-screen .gp-in:hover .gp-st b{color:#0d3f91}',
    '.gp-screen .gp-inclass .gp-st b{color:#56605b;text-decoration:none}.gp-screen .gp-inclass{cursor:default}.gp-screen .gp-inclass:hover{outline:none}',
    '.gp-ic-note{font-size:10.5px;font-weight:800;color:#56605b;border:1.5px solid #9aa39e;border-radius:6px;padding:0 4px;white-space:nowrap}',
    '.gp-lnk{color:#1d2320;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:2px;cursor:pointer}',
    '.gp-lnk:hover{color:#1F4D3D;text-decoration-thickness:2.5px}',
    '.gp-ep .gp-lnk span{text-decoration:underline}',
    '.gp-next{margin:0 10px 4px;font-weight:900;font-size:16px}.gp-next a{color:#1F4D3D}.gp-alldone{color:#1f7a4d}',
    '.gp-isnext{outline:3px solid #1F7A4D;outline-offset:-3px}',
    '.gp-arrow{flex:none;width:28px;height:18px;animation:gpbob 1.6s ease-in-out infinite;pointer-events:none}',
    '@keyframes gpbob{0%,100%{transform:translateX(-3px)}50%{transform:translateX(0)}}',
    '@media (prefers-reduced-motion:reduce){.gp-arrow{animation:none}}',
    '@media (max-width:640px){.gp-top{flex-wrap:wrap}.gp-ic{display:none}.gp-grid thead th:first-child{width:30%}.gp-st i{display:none}.gp-list.gp-two{grid-template-columns:1fr}}'
  ].join('\n');
  function css() {
    if (document.getElementById('gp-css')) return;
    var st = document.createElement('style'); st.id = 'gp-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  /* Which report each period sees on Assignments: gal_settings progress_show {periods:{'3':'landlady'}}.
     Set from the print page. A period with nothing set sees nothing. */
  function loadShow() { return readSetting('progress_show', { periods: {} }).then(function (v) { v.periods = v.periods || {}; return v; }); }
  function setShow(period, repKey) {
    return loadShow().then(function (v) { if (repKey) v.periods[period] = repKey; else delete v.periods[period]; return writeSetting('progress_show', v).then(function () { return v; }); });
  }

  /* Assignments: draw this student's card into el. Draws nothing when their period has no report
     turned on, and nothing (quietly) if anything fails, so Assignments itself is never affected. */
  function mount(el, email, opts) {
    if (!el || !email) return Promise.resolve();
    opts = opts || {};
    var lp = key(email);
    var both = 'in.(' + encodeURIComponent(lp + '@s.sfusd.edu') + ',' + encodeURIComponent(lp + '@sfusd.edu') + ')';
    return Promise.all([
      opts.report ? Promise.resolve(null) : getAll('students?email=' + both + '&select=period'),
      opts.report ? Promise.resolve(null) : loadShow(),
      loadReports()
    ]).then(function (r) {
      var repKey = opts.report;
      if (!repKey) {
        var p = ''; (r[0] || []).forEach(function (row) { if (!p) p = per(row.period); });
        repKey = p && r[1].periods[p];
      }
      if (!repKey || !(BUILTIN[repKey] || CUSTOM[repKey])) { el.innerHTML = ''; return null; }
      css();
      return loadOne(email, repKey).then(function (res) {
        el.innerHTML = card(res.student, { mode: 'screen', report: res.report, cols: res.cols, period: res.period, className: opts.className });
        return res;
      });
    }).catch(function () { el.innerHTML = ''; return null; });
  }

  window.GAL_PROGRESS = {
    BUILTIN: BUILTIN, EPISODES: EPISODES, KINDS: KINDS, STATUS: STATUS, DONE_AT: DONE_AT, ALMOST_AT: ALMOST_AT,
    ITEMS: REEL_ITEMS, item: item, report: report, find: find, custom: function () { return CUSTOM; },
    loadPeriod: loadPeriod, loadOne: loadOne, loadCols: loadCols, saveCols: saveCols,
    loadReports: loadReports, saveReport: saveReport, loadShow: loadShow, setShow: setShow, loadActivities: loadActivities,
    card: card, css: css, mount: mount, summary: summary, langCode: langCode, HOME: HOME
  };
})();

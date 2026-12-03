/* vacation/score.js — T-508. One scoring rule for the student page AND vacation/dashboard.html.
   VAC_SCORE(payload, marks, off) -> {score, max, core, extra, parts:{stepId:[done,total]}}
   Fair scores: solved on any try = 1 point; written parts count when filled (no ___, enough words);
   a ✗ from Mr. Toby (off(marks,key,answer) true) takes that point off until the answer changes.
   Extras (step.extra) can fill a missing point, never lower the score. */
(function () {
  function words(s) { return String(s || '').replace(/_{2,}/g, ' ').trim().split(/\s+/).filter(function (w) { return /[a-z0-9]/i.test(w); }); }
  function textOk(it, a) {
    a = String(a || '').trim();
    if (!a || /_{2,}/.test(a)) return false;
    if (it.st && a.replace(/\s+/g, ' ') === String(it.st).replace(/\s+/g, ' ')) return false;
    if (words(a).length < (it.min || 3)) return false;
    if (it.need && !it.need.test(a)) return false;
    return true;
  }
  function lieOk(P, st) {
    var L = P.lie || {}, n = 0;
    for (var i = 0; i < 3; i++) if (words((L.s || [])[i]).length >= (st.min || 4) && !/_{2,}/.test((L.s || [])[i] || '')) n++;
    return n === 3 && L.which != null && L.which !== '';
  }
  function lieText(P) { var L = P.lie || {}; return (L.s || []).map(function (x) { return String(x || '').trim(); }).join(' | '); }
  function score(P, marks, off) {
    P = P || {}; marks = marks || {};
    var V = window.VAC, R = P.R || {}, T = P.txt || {}, REC = P.rec || {}, core = 0, max = 0, extra = 0, parts = {};
    function isOff(k, a) { return !!(off && off(marks, k, a)); }
    function itemsDone(id, n) { var d = 0; for (var i = 0; i < n; i++) { var r = R[id + '.' + i]; if (r && r.done) d++; } return d; }
    V.STEPS.forEach(function (st) {
      var d = 0, t = 0;
      if (st.type === 'look') { t = 1; var L = P.look || {}; if (L.see && (L.won || L.own)) d = 1; }
      else if (st.type === 'look103') { t = 1; var L2 = P.look || {}; if (words(L2.see).length >= 1 && words(L2.won).length >= 3) d = 1; }
      else if (st.type === 'verbs' || st.type === 'fix') { t = st.items.length; d = itemsDone(st.id, t); }
      else if (st.type === 'read') { t = st.mc.length; d = itemsDone(st.id, t); }
      else if (st.type === 'mc') {
        t = st.items.length + (st.write || []).length; d = itemsDone(st.id, st.items.length);
        (st.write || []).forEach(function (it) { if (textOk(it, T[it.k]) && !isOff(it.k, T[it.k])) d++; });
      }
      else if (st.type === 'write') { t = st.items.length; st.items.forEach(function (it) { if (textOk(it, T[it.k]) && !isOff(it.k, T[it.k])) d++; }); }
      else if (st.type === 'record') { t = 1; if (REC[st.id] && REC[st.id].path) d = 1; }
      else if (st.type === 'para') { t = 1; var a = T[st.k]; if (words(a).length >= st.min && !/_{2,}/.test(a || '') && !isOff(st.k, a)) d = 1; }
      else if (st.type === 'lie') { t = 2; if (lieOk(P, st) && !isOff(st.k, lieText(P))) d++; if (REC[st.id] && REC[st.id].path) d++; }
      else if (st.type === 'ask') { t = st.items.length; st.items.forEach(function (it) { if (textOk({ st: it.st, min: 3 }, T[it.k]) && !isOff(it.k, T[it.k])) d++; }); }
      parts[st.id] = [d, t];
      if (st.type === 'done') return;
      if (st.extra) extra += d; else { core += d; max += t; }
    });
    return { score: Math.min(max, core + extra), max: max, core: core, extra: extra, parts: parts };
  }
  window.VAC_SCORE = score;
  window.VAC_TXT = { ok: textOk, words: words, lieOk: lieOk, lieText: lieText };
})();

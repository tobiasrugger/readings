/* dashboards/list/grades.js — the grades/ page on the front door (T-608, Dec 17 2026).
 * THIS FILE BELONGS TO WHOEVER OWNS grades/. Same entry shape as every list file. */
window.DASHBOARDS = (window.DASHBOARDS || []).concat([
{url:'grades/', name:'Semester grades — one class, only the assignments you pick', course:'both', group:'Data', note:'For report-card night. One period per tab (link ?p=3 opens Period 3). Tick which assignments count (saved per period; "Use these picks for every ELD 101 period" copies them). Big 0–4.5 cells, red — = not done, an Average column and a Not-done count; TAs greyed out. A yellow box lists possible duplicate names (one student, two sign-ins) with a Keep button and the merge SQL. 📋 Copy name + average, 🖨️ Print. Same data and bands as the gradebook. Short address: https://tobiasrugger.github.io/readings/grades/'}
]);

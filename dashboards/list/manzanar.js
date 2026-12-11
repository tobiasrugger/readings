/* dashboards/list/manzanar.js — the manzanar pages on the front door.
 *
 * THIS FILE BELONGS TO WHOEVER OWNS manzanar/. Add, rename or remove a line here
 * and nowhere else; no other chat touches it, so two chats can ship teacher
 * pages on the same day without one overwriting the other's entry.
 * (That happened twice in two days with the old single list.js — T-319.)
 *
 * Same entry shape as before: url, name, course ('101' | '103' | 'both'),
 * group (Data, Reading, Vocabulary, Speaking, Writing, Grammar, Unit), note.
 */
window.DASHBOARDS = (window.DASHBOARDS || []).concat([
{url:'manzanar/dashboard.html',         name:'Farewell to Manzanar',          course:'103', group:'Reading'},
{url:'manzanar/example/dashboard.html', name:'Manzanar Ch. 1 — shareable example (sample students)', course:'103', group:'Reading', note:'Standalone demo for other teachers. No password, made-up students; works in the browser only. Student page: manzanar/example/'}
]);

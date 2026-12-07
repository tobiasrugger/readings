/* dashboards/list/reflect.js — the reflection pages on the front door (T-538, Dec 2026).
 *
 * THIS FILE BELONGS TO WHOEVER OWNS reflect/. Add, rename or remove a line here
 * and nowhere else (T-319 split). Entry shape: url, name, course ('101' | '103' | 'both'),
 * group (Data, Reading, Vocabulary, Speaking, Writing, Grammar, Unit), note.
 */
window.DASHBOARDS = (window.DASHBOARDS || []).concat([
{url:'reflect/dashboard.html', name:'Reflections — how did I do today?', course:'both', group:'Data', note:'Focus, behavior, effort, our class per day; ⚠ low faces + private notes; class trend; 📽 class view (no names)'},
{url:'reflect/dashboard.html?kind=sem', name:'Semester reflection', course:'both', group:'Data', note:'Semester self-ratings, I can… chart per period, proud/hard/goals/letter (✓/✗)'}
]);

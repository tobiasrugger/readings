/* dashboards/list/archive.js — the recordings archive helper on the front door (T-547, Dec 2026).
 *
 * THIS FILE BELONGS TO WHOEVER OWNS archive/. Add, rename or remove a line here
 * and nowhere else (T-319 split). Entry shape: url, name, course ('101' | '103' | 'both'),
 * group (Data, Reading, Vocabulary, Speaking, Writing, Grammar, Unit), note.
 */
window.DASHBOARDS = (window.DASHBOARDS || []).concat([
{url:'archive/dashboard.html', name:'Recordings archive — save recordings to Drive', course:'both', group:'Speaking', note:'Downloads a whole storage bucket (fluency-recordings) as ~150 MB zips to put in SFUSD Drive before emptying it in Supabase. Reads only.'}
]);

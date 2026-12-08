/* dashboards/list/home.js — the home/ page on the front door (T-551).
 * THIS FILE BELONGS TO WHOEVER OWNS home/. Same entry shape as every list file. */
window.DASHBOARDS = (window.DASHBOARDS || []).concat([
{url:'home/dashboard.html', name:'Teacher Home — widgets for right now', course:'both', group:'Data', note:'Mr. Toby’s bookmark page. Follows the bell schedule to show the period you are teaching: a test running now (live scores, who left the page) jumps to the top; recent scores with students at 0–1; what’s planned next; writing to mark, Part E, read-alouds and stuck students; not-finished counts; Synergy marks to type; live check-ins; today’s translator use. Bell times are set at the bottom.'},
{url:'home/time.html', name:'Class time \u2014 who had our work on screen', course:'both', group:'Data', note:'Per period and week: how much of each class every student had a Galileo page on screen (assigned work, other pages, nothing), with a minute-by-minute strip, \u2713 Absent ticks, and printable student reports. Data starts the day tracking went live (presence/presence.js through track.js).'}
]);

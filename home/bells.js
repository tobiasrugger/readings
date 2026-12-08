/* home/bells.js — Galileo 2026-27 bell schedule, shared by Teacher Home (home/dashboard.html) and
   Class time (home/time.html). T-559 regular + block days, T-560 final exam days. Owner: Teacher Home chat. */
(function(){
/* T-559 (Dec 8 2026): Galileo's real 2026-27 bell schedule, from Toby's PDF "Galileo Bell Schedule – Regular Day".
   Mon/Tue/Fri = all 7 periods. Wed = block 2, 4, 6 (+ homeroom). Thu = block 1, 3, 5, 7. Lunch 12:15–12:55 (Thu 11:45–12:30). */
var REG=[{p:'1',s:'08:40',e:'09:30'},{p:'2',s:'09:35',e:'10:25'},{p:'3',s:'10:30',e:'11:20'},{p:'4',s:'11:25',e:'12:15'},{p:'5',s:'13:00',e:'13:50'},{p:'6',s:'13:55',e:'14:45'},{p:'7',s:'14:50',e:'15:40'}];
var SCHED={Mon:REG,Tue:REG,Fri:REG,
  Wed:[{p:'2',s:'08:40',e:'10:10'},{p:'HR',s:'10:15',e:'10:40'},{p:'4',s:'10:45',e:'12:15'},{p:'6',s:'13:00',e:'14:30'}],
  Thu:[{p:'1',s:'08:40',e:'10:10'},{p:'3',s:'10:15',e:'11:45'},{p:'5',s:'12:35',e:'14:05'},{p:'7',s:'14:10',e:'15:40'}]};
/* T-560: Final exam days 2026-27 (Toby's "Final Exam Bell Schedule Galileo SY2627"). Mon Dec 14 + Wed May 26 = regular days.
   Starred end times (1:05) include the extra minutes the district adds on early-release days. */
var FIN_A=[{p:'1',s:'08:40',e:'10:35',x:'Final'},{p:'3',s:'11:05',e:'13:00',x:'Final'},{p:'7',s:'13:45',e:'15:40',x:'Final'}];
var FIN_B=[{p:'2',s:'08:40',e:'10:35',x:'Final'},{p:'5',s:'11:05',e:'13:05',x:'Final'}];
var FIN_C=[{p:'4',s:'08:40',e:'10:35',x:'Final'},{p:'6',s:'11:05',e:'13:05',x:'Final'}];
var FIN_SHORT=[{p:'1',s:'08:40',e:'09:09'},{p:'2',s:'09:14',e:'09:43'},{p:'3',s:'09:48',e:'10:17'},{p:'4',s:'10:22',e:'10:51'},{p:'5',s:'11:23',e:'11:52'},{p:'6',s:'11:57',e:'12:26'},{p:'7',s:'12:31',e:'13:05'}];
var DATE_SCHED={'2026-12-15':FIN_A,'2026-12-16':FIN_B,'2026-12-17':FIN_C,'2026-12-18':FIN_SHORT,
  '2027-05-27':FIN_A,'2027-05-28':FIN_B,'2027-05-31':[],'2027-06-01':FIN_C,'2027-06-02':FIN_SHORT};
var DATE_LABEL={'2026-12-15':'Finals day 1','2026-12-16':'Finals day 2','2026-12-17':'Finals day 3','2026-12-18':'Finals: short classes',
  '2027-05-27':'Finals day 1','2027-05-28':'Finals day 2','2027-05-31':'No school (Memorial Day)','2027-06-01':'Finals day 3','2027-06-02':'Last day: short classes'};
function forDate(ds){ /* ds = 'YYYY-MM-DD' (Los Angeles) → list of {p,s,e,x} ([] = no school) */
  if(DATE_SCHED.hasOwnProperty(ds))return DATE_SCHED[ds];
  var wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(ds+'T12:00:00Z').getUTCDay()];
  if(wd==='Sat'||wd==='Sun')return [];
  return SCHED[wd]||REG;
}
window.GAL_BELLS={REG:REG,SCHED:SCHED,DATE_SCHED:DATE_SCHED,DATE_LABEL:DATE_LABEL,FIN_A:FIN_A,FIN_B:FIN_B,FIN_C:FIN_C,FIN_SHORT:FIN_SHORT,forDate:forDate};
})();

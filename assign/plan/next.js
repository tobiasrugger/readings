/* assign/plan/next.js — tomorrow's new work (T-550). Read by https://tobiasrugger.github.io/readings/assign/plan/
   Planned BY COURSE: every period in a course gets the same work and the same message (Toby, Dec 7: P1, P4, P6 are
   usually the same). "message" is the banner students see at the top of their Assignments page with the new work —
   e.g. "Test on Thursday! Today: practice." Mr. Toby can change it on the plan page before pushing.
   A period may get its own extra items under "extra". Nothing reaches students until Mr. Toby presses Push. */
window.PLAN_NEXT = {
  date: '2026-12-08',
  courses: {
    '101': { name: 'ELD 101', periods: ['1','4','6'], focus: 'Story Reels',
             message: 'Today: get ready to talk about Story Reel 5.',
             items: [ { href: '/readings/talk/?story=reel05', title: 'Get ready to talk: Story Reel 5' } ] },
    '103': { name: 'ELD 103', periods: ['3','5'], focus: "Thank You, Ma'am",
             message: "Today: get ready to talk about Thank You, Ma'am.",
             items: [ { href: '/readings/talk/?story=tyma', title: "Get ready to talk: Thank You, Ma'am" } ] }
  },
  extra: {}
};

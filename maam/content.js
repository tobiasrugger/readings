/* maam/content.js — T-589 (Dec 10 2026): every word of the Ma'am and Sir page, shared by
   index.html (student page), print.html (paper version) and dashboard.html (teacher).
   Practice ids never change or get renumbered (saved answers are keyed by them). */
window.MA = {
  title: 'Ma’am and Sir',
  sub: 'Polite words for an adult you talk to',
  unit: 'maam',            /* eld103_donow.unit */
  slug: 'maam',            /* gradebook slug, song_tr slug */
  p1: {
    head: 'Part 1 · What is ma’am?',
    lines: [
      'Ma’am is short for madam.',
      'We say ma’am like the name Sam, but with an m: mam.',
      'The little mark ’ shows that letters are missing. Madam loses the letters d and a.',
      'It works like don’t. Don’t is short for do not. The mark shows where the o was.'
    ]
  },
  p2: {
    head: 'Part 2 · Ma’am for a woman, sir for a man',
    words: [
      { w: 'ma’am', who: 'a woman', ex: 'Excuse me, ma’am.', art: 'woman' },
      { w: 'sir', who: 'a man', ex: 'Yes, sir.', art: 'man' }
    ],
    lines: [
      'We say ma’am and sir to be polite.',
      'We use them with an adult we do not know well, or an adult we respect: a teacher, a police officer, a customer, a stranger on the bus.',
      'Friends do not say ma’am or sir to friends.'
    ]
  },
  /* auto-checked items. a = right answer. Hints 1 and 2; after the 3rd miss the answer is shown. */
  items: [
    { id: 'q1', part: 1, q: 'Ma’am is short for ___.', opts: ['madam', 'mama', 'man'], a: 'madam',
      h: ['Look at Part 1. The long word has the letter d.', 'Ma’am = m-a-d-a-m.'] },
    { id: 'pr1', part: 3, art: 'bus', q: 'You get on the bus. You say to the driver: “Good morning, ___.”', opts: ['ma’am', 'sir'], a: 'sir',
      h: ['Look at the driver. Is it a man or a woman?', 'Ma’am is for a woman. Sir is for a man.'] },
    { id: 'pr2', part: 3, art: 'lunch', q: 'The woman in the cafeteria gives you lunch. You say: “Thank you, ___.”', opts: ['ma’am', 'sir'], a: 'ma’am',
      h: ['Look at the person who gives the food. Is it a man or a woman?', 'Ma’am is for a woman. Sir is for a man.'] },
    { id: 'pr3', part: 3, art: 'police', q: 'A police officer helps you cross the street. She smiles. You say: “Thank you, ___.”', opts: ['ma’am', 'sir'], a: 'ma’am',
      h: ['Read again: “She smiles.” Who is she?', 'She = a woman. Ma’am is for a woman.'] },
    { id: 'pr4', part: 3, art: 'wallet', q: 'A man drops his wallet in the store. You say: “Excuse me, ___! You dropped this.”', opts: ['ma’am', 'sir'], a: 'sir',
      h: ['Read again: “A man drops his wallet.”', 'Sir is for a man.'] }
  ],
  p3: { head: 'Part 3 · Practice: ma’am or sir?' },
  p4: {
    head: 'Part 4 · In the story',
    lines: [
      'Langston Hughes is the author of the story “Thank You, Ma’am.”',
      'At the end of the story, the boy, Roger, stands on the steps. He wants to say “Thank you, ma’am” to Mrs. Jones.',
      'He cannot say it. Then she shuts the door.'
    ],
    q: 'Why is it hard for Roger to say “Thank you, ma’am”?',
    frame: 'I think it is hard because ___.',
    bank: ['ashamed', 'surprised', 'nervous', 'kind', 'thankful', 'she gave him money', 'he tried to steal', 'he did not expect it'],
    min: 3,
    think: ['Have you ever wanted to thank someone, and the words did not come?', 'What would you say to Mrs. Jones?']
  },
  p5: {
    head: 'Part 5 · Say it out loud',
    lines: ['Thank you, ma’am.', 'Yes, sir.', 'Excuse me, ma’am.', 'Good morning, sir.'],
    say: '/readings/say/?set=maam'
  },
  dirs: {
    start: 'Start here: read Part 1. Press 🔊 to hear it.',
    q1: 'Answer the question.',
    p2: 'Read Part 2. Press 🔊 on ma’am and on sir.',
    pr: 'Next: ma’am or sir? Look at the picture.',
    p4: 'Read Part 4. Then write your answer below.',
    w: 'Write your answer. Use 3 or more words.',
    say: 'Now say it out loud 🎤',
    done: 'You finished this part. Great work!',
    tryAgain: 'Try again.',
    shown: 'Here is the answer. Tap it to finish.',
    good: 'Good thinking!'
  },
  quips: ['Linh: Look at the picture again!', 'Mateo: Almost! Try one more time.', 'Amira: Read the sentence again.', 'Jun: You can do it!', 'Paolo: Look for he or she.'],
  /* score: each auto item solved (any try) = 1; the written answer (3+ words, not marked ✗) = 1 */
  max: 6,
  score: function (ST, off) {
    var s = 0; (this.items || []).forEach(function (it) { var p = (ST.p || {})[it.id]; if (p && p.ok) s++; });
    var w = String((ST.w || '')).trim(); if (w.split(/\s+/).filter(Boolean).length >= this.p4.min && !(off && off('w1', w))) s++;
    return { score: s, max: this.max };
  }
};

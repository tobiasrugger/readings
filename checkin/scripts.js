/* readings/checkin/scripts.js — what Mr. Toby asks at his desk (T-537, Dec 2026)
 *
 * One entry per story. For each part of the story page (its section id), the questions
 * to ASK OUT LOUD, with what a good answer sounds like. Short and plain on purpose:
 * the student talks, Mr. Toby taps ✓ / ½ / ✗.
 *   q   = the question to ask
 *   a   = what a good answer has in it (for Mr. Toby, never shown to students)
 *   open: true = opinion / "why do you think" — any answer they can explain is fine
 *   words: [...] = a word check (say the word, they tell you what it means)
 * Adding a story = one more entry here plus one line in STORIES in index.html.
 */
window.CHECKIN_SCRIPTS = {
  thank_you_maam: {
    before: {
      title: 'Before you read · the words',
      words: [
        ['purse', 'a bag a woman carries for money and things'],
        ['stoop', 'to bend your body forward and down'],
        ['frail', 'thin and weak'],
        ['half nelson', 'a hold around someone’s neck from behind'],
        ['blue suede shoes', 'soft blue shoes, very cool in the 1950s'],
        ['icebox', 'an old word for a refrigerator'],
        ['presentable', 'clean and neat enough to be seen'],
        ['ashamed', 'feeling bad because you did something wrong'],
        ['trust', 'to believe someone will do the right thing'],
        ['latch', 'a metal piece that keeps a door shut']
      ],
      qs: [
        { q: 'Who wrote this story?', a: 'Langston Hughes.' },
        { q: 'Where and when does it happen?', a: 'In a big American city, late at night.' }
      ]
    },
    p1: {
      title: 'Part 1 · The purse',
      qs: [
        { q: 'Who are the two people in Part 1?', a: 'A big woman (Mrs. Luella Bates Washington Jones) and a teenage boy (Roger).' },
        { q: 'What does the boy try to do?', a: 'Take her purse / steal her purse.' },
        { q: 'What goes wrong for him?', a: 'The strap breaks, the purse is heavy, he falls down.' },
        { q: 'What does the woman do to him?', a: 'She kicks him, picks him up by the shirt, shakes him, holds him, and drags him home.' },
        { q: 'Why do you think she does not call the police?', a: 'Any reason they can explain (she wants to help him, teach him, she sees he is a kid…).', open: true }
      ]
    },
    p2: {
      title: 'Part 2 · Inside her room',
      qs: [
        { q: 'What does Mrs. Jones tell Roger to do first at her home?', a: 'Wash his face.' },
        { q: 'Why did Roger want the money?', a: 'To buy blue suede shoes.' },
        { q: 'The door is open. Why doesn’t Roger run away?', a: 'Any reason they can explain (he wants her to trust him, he is hungry, he is surprised she is kind…).', open: true },
        { q: 'What does Mrs. Jones say about when she was young?', a: 'She also did bad things / things she won’t talk about.' }
      ]
    },
    p3: {
      title: 'Part 3 · Dinner and the door',
      qs: [
        { q: 'What do they eat together?', a: 'Lima beans and ham, cake, cocoa.' },
        { q: 'What does she give Roger at the end? Why?', a: 'Ten dollars, for the blue suede shoes — and tells him not to steal again.' },
        { q: 'What does Roger say at the door?', a: 'Only “Thank you, ma’am.” He wants to say more but can’t.' },
        { q: 'Does he ever see her again?', a: 'No, never.' },
        { q: 'Do you think Roger will steal again? Why?', a: 'Any answer they can explain with the story.', open: true }
      ]
    },
    after: {
      title: 'The whole story',
      qs: [
        { q: 'Tell me the story in three sentences: beginning, middle, end.', a: 'Roger tries to steal her purse and falls → she takes him home, he washes, they eat → she gives him ten dollars and he leaves; he never sees her again.' },
        { q: 'Is Mrs. Jones tough, kind, or both? Give one example.', a: 'Both — tough: kicks him, drags him home; kind: feeds him, trusts him, gives him money.' },
        { q: 'Why is the story called “Thank You, Ma’am”?', a: 'Those are the only words Roger can say at the end, but they mean a lot.' }
      ]
    }
  }
};

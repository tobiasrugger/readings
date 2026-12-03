/* vacation/content-103.js — T-508 (Nov 30 2026). ELD 103 "What did you do this vacation?" — simple past,
   past continuous (interrupted past), past perfect, used to. Data only; engine = vacation/engine.js.
   Score (fair scores): every item solved on any try = 1 point. GAL_MAX = 33:
   look 1 + checks 8 + fix 8 + interrupted past 5 + 2 written + past perfect 5 + 1 written + paragraph 1 + two truths and a lie 2.
   "Ask Mr. Toby" is extra. Marks keys: a1, a2, b1, para, lie, ask1, ask2. */
window.VAC = {
  LEVEL: 103, TABLE: 'eld103_donow', UNIT: 'vacation-103', SLUG: 'vacation-103',
  TITLE: 'What did you do this vacation?', SUB: 'ELD 103 · telling a story in the past',
  STEPS: [
    { id: 'look', type: 'look103', label: 'Look', pic: 'nyc',
      dir: 'Look at the picture. Finish the sentences. Type words from the box, or your own words.',
      bank: [
        ['People', ['a man', 'an older woman', 'a mother and son', 'a taxi driver']],
        ['Things and places', ['a suitcase', 'a taxi', 'snow', 'a lamp post', 'skyscrapers', 'a city street']],
        ['Ideas for “I wonder why”', ['he has a suitcase', 'they are smiling', 'she is wearing a coat', 'he came to the city']]
      ] },

    { id: 'read', type: 'read', label: 'Mr. Toby’s trip', pic: 'nyc',
      dir: 'Listen and read about Mr. Toby’s trip. Tap 🔊 to hear a sentence. Tap a word to see it in your language.',
      title: 'Mr. Toby’s Trip to New York',
      paras: [
        { pic: 'plane', s: ['Mr. Toby went to New York City to visit his mother for vacation.', 'While he was flying over the middle of the country, the plane suddenly shook, and his coffee spilled on his shirt.'] },
        { pic: 'coat', s: ['By the time he arrived, it had already started to snow.'] },
        { pic: 'turkey', s: ['His mother had cooked half of the dinner before he walked in the door, so he made the mashed potatoes.', 'They ate, talked, and laughed until midnight.'] },
        { pic: 'skate', s: ['When Mr. Toby was a kid, he used to ice-skate in Central Park every winter.', 'This time, he only walked around the lake, because he had forgotten his gloves.'] },
        { pic: 'pretzel', s: ['While he was eating a hot pretzel, a pigeon stole a piece of it!', 'He took the subway downtown and saw the tall buildings lit up at night.'] },
        { pic: 'miss', s: ['It was a great trip, but by Sunday he had started to miss his students.'] }
      ],
      mcDir: 'Answer the questions. After each answer, read the “why”.',
      mc: [
        { q: 'What was happening when the plane shook?', o: ['He was flying over the middle of the country.', 'He was eating dinner with his mother.', 'He was sleeping at home.'],
          why: '“While he was flying…” is the long action. The plane shook in the middle of it.' },
        { q: 'Which happened FIRST?', o: ['It started to snow.', 'Mr. Toby arrived.', 'They happened at the same time.'],
          why: '“It had already started” = had + started. Had + verb shows the earlier action.' },
        { q: 'Who cooked most of the dinner before he arrived?', o: ['his mother', 'Mr. Toby', 'a neighbor'] },
        { q: 'What did Mr. Toby make?', o: ['the mashed potatoes', 'the turkey', 'the pie'] },
        { q: '“He used to ice-skate” means…', o: ['He ice-skated many times when he was young, but not now.', 'He ice-skates every winter now.', 'He never learned to ice-skate.'],
          why: 'Used to + verb = something you did many times in the past, but you don’t do now.' },
        { q: 'Why did he only walk around the lake?', o: ['He had forgotten his gloves.', 'The lake was closed.', 'It was too hot.'] },
        { q: 'What happened while he was eating a pretzel?', o: ['A pigeon stole a piece of it.', 'It started to rain.', 'He dropped his phone.'] },
        { q: 'How did he feel by Sunday?', o: ['He had started to miss his students.', 'He wanted to stay in New York forever.', 'He was angry at the pigeon.'] }
      ] },

    { id: 'fix', type: 'fix', label: 'Fix it', pic: 'write',
      dir: 'Each sentence has ONE wrong word. Tap the wrong word, then type the correct form.',
      items: [
        { s: 'While he was fly over the country, the plane shook.', bad: 'fly', fix: 'flying' },
        { s: 'By the time he arrived, it has already started to snow.', bad: 'has', fix: 'had' },
        { s: 'His mother had cook half of the dinner.', bad: 'cook', fix: 'cooked' },
        { s: 'They eated, talked, and laughed until midnight.', bad: 'eated', fix: 'ate' },
        { s: 'When he was a kid, he use to ice-skate every winter.', bad: 'use', fix: 'used' },
        { s: 'He had forget his gloves.', bad: 'forget', fix: 'forgotten' },
        { s: 'A pigeon steal a piece of his pretzel.', bad: 'steal', fix: 'stole' },
        { s: 'By Sunday, he had start to miss his students.', bad: 'start', fix: 'started' }
      ] },

    { id: 'inter', type: 'mc', label: 'Was …ing when', pic: 'phone',
      dir: 'Choose the right words. Then write two sentences about you.',
      rule: '<b>was / were + -ing</b> = the long action. <b>Simple past</b> = the short action that stops it.<br>I <u>was sleeping</u> when my phone <u>rang</u>.',
      items: [
        { q: 'I ___ when my phone rang.', o: ['was sleeping', 'slept', 'sleep'] },
        { q: 'My brother ___ TV when the lights went out.', o: ['was watching', 'watched', 'watches'] },
        { q: 'We were eating dinner when my uncle ___.', o: ['arrived', 'was arriving', 'arrives'] },
        { q: 'While she ___ to school, it started to rain.', o: ['was walking', 'walked', 'walks'] },
        { q: 'They were playing soccer when the ball ___ the window.', o: ['broke', 'was breaking', 'breaks'] }
      ],
      write: [
        { k: 'a1', q: 'Something that happened to you this vacation:', st: 'I was ___ing when ___.', min: 6, need: /\b(was|were)\s+\w+ing\b/i, needTip: 'Use was or were + -ing.' },
        { k: 'a2', q: 'One more:', st: 'While I was ___ing, ___.', min: 6, need: /\b(was|were)\s+\w+ing\b/i, needTip: 'Use was or were + -ing.' }
      ] },

    { id: 'perf', type: 'mc', label: 'Had + verb', pic: 'late',
      dir: 'Choose the right words. Then write one sentence about you.',
      rule: '<b>had + past verb</b> (had eaten, had left, had started) = the action that happened <b>earlier</b>.<br>By the time I woke up, my family <u>had already eaten</u>.',
      items: [
        { q: 'By the time I woke up, my family ___ breakfast.', o: ['had already eaten', 'already eat', 'has eating'] },
        { q: 'When we got to the store, it ___.', o: ['had closed', 'closes', 'has close'] },
        { q: 'I ___ snow before I visited New York.', o: ['had never seen', 'never see', 'have never saw'] },
        { q: 'She was tired because she ___ all night.', o: ['had worked', 'works', 'has work'] },
        { q: '“When I arrived, the movie had started.” Which happened first?', o: ['The movie started.', 'I arrived.', 'Both at the same time.'] }
      ],
      write: [
        { k: 'b1', q: 'About your vacation:', st: 'By the time I ___, ___ had already ___.', min: 7, need: /\bhad\s+(already\s+|never\s+|just\s+)?\w+/i, needTip: 'Use had + a past verb.' }
      ] },

    { id: 'para', type: 'para', label: 'Your story', pic: 'write',
      dir: 'Write a paragraph about your vacation: 5 or more sentences. Try to use each kind of past on the list.',
      k: 'para', min: 40,
      checks: [
        { t: 'Simple past (went, ate, saw)', re: /\b(went|ate|saw|was|were|had|did|made|got|took|bought|stayed|played|visited|watched|cooked|talked|walked|slept)\b/i },
        { t: 'was / were + -ing', re: /\b(was|were)\s+\w+ing\b/i },
        { t: 'had + past verb', re: /\bhad\s+(already\s+|never\s+|just\s+)?(been|gone|eaten|seen|done|made|left|started|finished|forgotten|\w+ed)\b/i },
        { t: 'A time word (first, then, after that, by the time, finally)', re: /\b(first|then|after that|later|by the time|finally|before|after|while|when)\b/i }
      ],
      help: ['During the vacation, I ___.', 'First, I ___. Then, ___.', 'While I was ___ing, ___.', 'By the time ___, ___ had already ___.', 'When I was a kid, I used to ___, but this year ___.', 'Finally, ___.'] },

    { id: 'lie', type: 'lie', label: 'Two truths and a lie', pic: 'lie',
      dir: 'Write three sentences about your life in the past. Two are true. One is NOT true. Then record yourself reading all three. The class will guess the lie!',
      k: 'lie', min: 4, max: 60,
      ex: ['When I was a kid, I used to have a pet chicken.', 'I was sleeping when the earthquake started.', 'I had never seen the ocean before I came to San Francisco.'] },

    { id: 'ask', type: 'ask', label: 'Ask Mr. Toby', pic: 'nyc', extra: true,
      dir: 'Ask Mr. Toby two questions about his trip. Use the past.',
      items: [
        { k: 'ask1', st: 'What were you doing when ___?', ex: 'What were you doing when the plane shook?' },
        { k: 'ask2', st: 'Had you ever ___ before?', ex: 'Had you ever seen a pigeon steal food before?' }
      ] },

    { id: 'done', type: 'done', label: 'Finish', pic: 'nyc' }
  ]
};

/* vacation/content-101.js — T-508 (Nov 30 2026). ELD 101 "What did you do this vacation?" — simple past.
   Data only; the engine is vacation/engine.js. Shared with vacation/dashboard.html.
   Score (fair scores): every item solved on any try = 1 point. GAL_MAX = 33:
   look 1 + verbs 12 + checks 8 + fix 6 + write 5 + record 1. "Ask Mr. Toby" is extra (can fill a missing point, never lowers).
   Marks (Mr. Toby's ✓ / ✗ / note): keys w1..w5 (written sentences) and ask1, ask2. */
window.VAC = {
  LEVEL: 101, TABLE: 'eld103_donow', UNIT: 'vacation-101', SLUG: 'vacation-101',
  TITLE: 'What did you do this vacation?', SUB: 'ELD 101 · the past',
  STEPS: [
    { id: 'look', type: 'look', label: 'Look', pic: 'nyc',
      dir: 'Look at the picture. What do you see? Tap one. Then tap what you wonder.',
      see: ['a man', 'a woman', 'a taxi', 'snow', 'tall buildings', 'a suitcase'],
      won: ['who the woman is.', 'where they are.', 'if it is cold.', 'why he has a suitcase.'] },

    { id: 'verbs', type: 'verbs', label: 'Then and now', pic: 'write',
      dir: 'Today and yesterday. Listen. Tap the word for YESTERDAY.',
      rule: 'Many words add -ed: cook → cooked, walk → walked. Some words change: go → went, eat → ate.',
      items: [
        { now: 'go', o: ['went', 'goed', 'goes'], pic: 'nyc' },
        { now: 'fly', o: ['flew', 'flied', 'flies'], pic: 'plane' },
        { now: 'wear', o: ['wore', 'weared', 'wears'], pic: 'coat' },
        { now: 'cook', o: ['cooked', 'cooks', 'cook'], pic: 'turkey' },
        { now: 'eat', o: ['ate', 'eated', 'eats'], pic: 'turkey' },
        { now: 'talk', o: ['talked', 'talks', 'talk'], pic: 'turkey' },
        { now: 'walk', o: ['walked', 'walks', 'walk'], pic: 'park' },
        { now: 'buy', o: ['bought', 'buyed', 'buys'], pic: 'pretzel' },
        { now: 'take', o: ['took', 'taked', 'takes'], pic: 'subway' },
        { now: 'see', o: ['saw', 'seed', 'sees'], pic: 'buildings' },
        { now: 'is', o: ['was', 'is', 'were'], pic: 'miss', subj: 'He' },
        { now: 'miss', o: ['missed', 'misses', 'miss'], pic: 'miss' }
      ] },

    { id: 'read', type: 'read', label: 'Mr. Toby’s vacation', pic: 'nyc',
      dir: 'Listen and read about Mr. Toby’s vacation. Tap 🔊 to hear a sentence. Tap a word to see it in your language.',
      title: 'Mr. Toby’s Vacation',
      paras: [
        { pic: 'plane', s: ['Mr. Toby went to New York City to visit his mother for vacation.', 'He flew on a plane for six hours.'] },
        { pic: 'coat', s: ['It was very cold, so he wore a big coat.'] },
        { pic: 'turkey', s: ['On Thursday, he and his mother cooked a turkey.', 'They ate dinner together and talked for a long time.'] },
        { pic: 'park', s: ['On Friday, they walked in Central Park.'] },
        { pic: 'pretzel', s: ['Mr. Toby bought a hot pretzel and took the subway downtown.', 'He saw very tall buildings.'] },
        { pic: 'miss', s: ['He was happy, but he missed his students!'] }
      ],
      mcDir: 'Answer the questions. Look back at the story if you need to.',
      mc: [
        { q: 'Where did Mr. Toby go?', o: ['New York City', 'Chicago', 'Mexico City'] },
        { q: 'Who did he visit?', o: ['his mother', 'his son', 'his students'] },
        { q: 'How did he get there?', o: ['He flew on a plane.', 'He took a bus.', 'He drove a car.'] },
        { q: 'Was it warm in New York?', o: ['No, it was cold.', 'Yes, it was hot.', 'Yes, it was warm.'] },
        { q: 'What did they cook on Thursday?', o: ['a turkey', 'a pizza', 'rice and beans'] },
        { q: 'Where did they walk on Friday?', o: ['in Central Park', 'at the school', 'on the beach'] },
        { q: 'What did Mr. Toby buy?', o: ['a hot pretzel', 'a big coat', 'a new phone'] },
        { q: 'Did he miss his students?', o: ['Yes, he did.', 'No, he didn’t.', 'Yes, he does.'] }
      ] },

    { id: 'fix', type: 'fix', label: 'Fix it', pic: 'write',
      dir: 'Oh no! Mr. Toby made mistakes. Each sentence has ONE wrong word. Tap the wrong word. Then type the right word.',
      items: [
        { s: 'Mr. Toby goed to New York City.', bad: 'goed', fix: 'went' },
        { s: 'He fly on a plane for six hours.', bad: 'fly', fix: 'flew' },
        { s: 'It is very cold, so he wore a big coat.', bad: 'is', fix: 'was' },
        { s: 'They eated dinner together.', bad: 'eated', fix: 'ate' },
        { s: 'On Friday, they walk in Central Park.', bad: 'walk', fix: 'walked' },
        { s: 'He buyed a hot pretzel.', bad: 'buyed', fix: 'bought' }
      ] },

    { id: 'write', type: 'write', label: 'Your vacation', pic: 'write',
      dir: 'Now tell about YOUR vacation. Change the ___ to your words.',
      bank: { title: 'Words you can use', groups: [
        ['Places', ['my house', 'my aunt’s house', 'the park', 'the mall', 'Chinatown', 'the beach', 'the library', 'a restaurant']],
        ['Past words', ['went', 'ate', 'saw', 'played', 'watched', 'slept', 'visited', 'cooked', 'stayed', 'talked', 'bought', 'felt']],
        ['Feelings', ['happy', 'tired', 'bored', 'excited', 'relaxed', 'sad']]
      ] },
      items: [
        { k: 'w1', q: 'Where did you go?', st: 'I went to ___.', min: 3, also: 'Or: I stayed home.' },
        { k: 'w2', q: 'What did you eat?', st: 'I ate ___.', min: 3 },
        { k: 'w3', q: 'Who did you see?', st: 'I saw ___.', min: 3 },
        { k: 'w4', q: 'What did you do?', st: 'I ___ with ___.', min: 4 },
        { k: 'w5', q: 'How did you feel?', st: 'I felt ___ because ___.', min: 5 }
      ] },

    { id: 'record', type: 'record', label: 'Record', pic: 'mic',
      dir: 'Read your sentences out loud. Tap the red button to record. Tap it again to stop. Listen to yourself.',
      from: 'write', max: 90 },

    { id: 'ask', type: 'ask', label: 'Ask Mr. Toby', pic: 'nyc', extra: true,
      dir: 'Ask Mr. Toby two questions about his vacation. Start with “Did you…?”',
      items: [
        { k: 'ask1', st: 'Did you ___?', ex: 'Did you see snow?' },
        { k: 'ask2', st: 'Did you ___?', ex: 'Did you eat pizza?' }
      ] },

    { id: 'done', type: 'done', label: 'Finish', pic: 'nyc' }
  ]
};

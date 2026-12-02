/* games/lights-out/content.js — T-523 (Dec 1 2026). Story Game #1 for ELD 101: "Lights Out".
   An original point-and-tap mystery in the spirit of the indie game students love (Bad Parenting):
   a dark apartment at midnight, Mom working late, a scary "Paper Man" from a bedtime story —
   but uncanny, never gory, and it ends warm (the Paper Man is the neighbor's paper lantern; tomorrow is your birthday).
   The puzzles ARE the reading: you only find the batteries if you read Mom's note.
   Grammar: there is / there are, next to / under / on / in, time (midnight, 12:30, one o'clock), feelings.
   Shared by index.html (student) and dashboard.html (teacher): words, scenes, items, score rule, lines for Pre-translate. */
(function () {
  var G = {};
  G.key = 'lights-out';
  G.title = 'Lights Out';
  G.unit = 'game-lights-out';          /* eld103_donow.unit (no new table) */
  G.slug = 'games/lights-out';         /* gradebook column (GAL_SLUG_KEEP) */
  G.trSlug = 'game-lights-out';        /* song_tr cache slug */
  G.TABLE = 'eld103_donow';

  /* ---------- WORDS (the Word Bag). pic = art key in art.js ---------- */
  G.WORDS = [
    { w: 'lamp', d: 'a small light in a room', pic: 'lamp' },
    { w: 'clock', d: 'it tells you the time', pic: 'clock' },
    { w: 'midnight', d: '12:00 at night', pic: 'midnight' },
    { w: 'window', d: 'glass in the wall; you look outside', pic: 'window' },
    { w: 'shadow', d: 'a dark shape on the ground or wall', pic: 'shadow' },
    { w: 'note', d: 'a short letter on paper', pic: 'note' },
    { w: 'drawer', d: 'a box in a table or desk; you pull it open', pic: 'drawer' },
    { w: 'flashlight', d: 'a small light you hold in your hand', pic: 'flashlight' },
    { w: 'batteries', d: 'they give power to a flashlight or a toy', pic: 'batteries' },
    { w: 'hallway', d: 'the long space between rooms', pic: 'hallway' },
    { w: 'fridge', d: 'a big cold box for food', pic: 'fridge' },
    { w: 'calendar', d: 'a page with the days and months', pic: 'calendar' },
    { w: 'birthday', d: 'the day you were born', pic: 'birthday' },
    { w: 'knock', d: 'hit a door with your hand: knock, knock!', pic: 'knock' },
    { w: 'neighbor', d: 'a person who lives next to you', pic: 'neighbor' },
    { w: 'lantern', d: 'a light inside paper or glass', pic: 'lantern' },
    { w: 'scared', d: 'afraid; you feel fear', pic: 'scared' }
  ];

  /* ---------- SCENES. Each hotspot: id, words it puts in the bag, sentences you read ---------- */
  G.SCENES = [
    { id: 'intro', name: 'Start', art: 'building',
      text: ['It is late. It is 11:50 at night.', 'Mom works at a restaurant. She is not home.', 'You are in bed. You are not sleepy.', 'Then … the lights go out.'] },
    { id: 'bed', name: 'Bedroom', art: 'bedroom', min: 4,
      dir: 'Tap things in your bedroom. Find 4 things. Read the note on the desk.',
      hs: [
        { id: 'lamp', label: 'lamp', words: ['lamp'], s: ['You turn on the lamp. Click. Nothing!', 'The lights are out.'] },
        { id: 'clock', label: 'clock', words: ['clock', 'midnight'], s: ['There is a clock on the wall.', 'It says 11:55. It is almost midnight.'] },
        { id: 'window', label: 'window', words: ['window', 'shadow'], s: ['You look out the window. The street is dark.', 'There is a tall shadow next to the tree.'] },
        { id: 'note', label: 'note', words: ['note'], s: ['There is a note on the desk. It is from Mom.'], note: ['Hi! I am at work.', 'I come home at 12:30.', 'The flashlight is in the drawer.', 'The batteries are in the kitchen.', 'Love, Mom'] },
        { id: 'drawer', label: 'drawer', words: ['drawer', 'flashlight', 'batteries'], s: ['You open the drawer. There is a flashlight!', 'But there are no batteries in it.'] },
        { id: 'cat', label: 'Mochi', words: [], s: ['This is Mochi, your cat.', 'Mochi is under the blanket. Mochi is scared too.'] }
      ] },
    { id: 'hall', name: 'Hallway', art: 'hallway', min: 3,
      dir: 'Tap things in the hallway. Find 3 things.',
      hs: [
        { id: 'photo', label: 'photo', words: ['hallway'], s: ['There is a family photo on the wall.', 'Mom, Grandma and you. Everybody is smiling.'] },
        { id: 'paper', label: 'paper', words: [], s: ['There are small pieces of white paper on the floor.', 'Where are they from?'] },
        { id: 'sound', label: 'sound', words: [], s: ['You hear a sound from the kitchen.', 'Tap … tap … tap.'] },
        { id: 'bath', label: 'bathroom', words: [], s: ['This is the bathroom. The door is open.', 'It is very dark inside.'] }
      ],
      story: ['Grandma tells a story.', 'The Paper Man has a white paper face.', 'He walks at midnight.', 'He looks for children who are awake.'] },
    { id: 'kit', name: 'Kitchen', art: 'kitchen', min: 4,
      dir: 'Tap things in the kitchen. Find 4 things. Listen to the phone.',
      hs: [
        { id: 'fridge', label: 'fridge', words: ['fridge'], s: ['This is the fridge. It is quiet.', 'There is a small lion on the fridge door.'] },
        { id: 'rain', label: 'window', words: [], s: ['Rain hits the kitchen window.', 'Tap … tap … tap. It is only the rain!'] },
        { id: 'cal', label: 'calendar', words: ['calendar', 'birthday'], s: ['There is a calendar next to the window.', 'December 2: MY BIRTHDAY! Tomorrow is your birthday.'] },
        { id: 'box', label: 'box', words: [], s: ['There is a box on the table.', 'It says: DO NOT OPEN!'] },
        { id: 'phone', label: 'phone', words: [], s: ['Mom’s old phone is on the table. There is a message.', 'Tap ▶ to listen.'] }
      ],
      voicemail: ['Hi, sweetie. It is Mom.', 'I am sorry. The restaurant is very busy.', 'I come home at one o’clock, not twelve thirty.', 'Mrs. Chen from upstairs will check on you.', 'Go to sleep. I love you.'] },
    { id: 'door', name: 'Front door', art: 'door', min: 3,
      dir: 'Someone is at the door! Tap things. Read the paper under the door.',
      hs: [
        { id: 'knock', label: 'door', words: ['knock'], s: ['Knock, knock, knock!', 'It is 12:00. It is midnight. Somebody is at the door.'] },
        { id: 'peep', label: 'peephole', words: ['scared'], s: ['You look through the small hole in the door.', 'There is a tall person. The face is white and round. It is paper!', 'You are scared.'] },
        { id: 'slip', label: 'paper', words: ['neighbor', 'lantern'], s: ['A paper comes under the door.'], note: ['Hello! It is Mrs. Chen from 3B, upstairs.', 'Your mom called me.', 'I have a paper lantern because the lights are out.', 'Please open the door.'] },
        { id: 'mochi2', label: 'Mochi', words: [], s: ['Mochi is next to the door. Mochi is not scared.', 'Mochi knows this person!'] }
      ] },
    { id: 'end', name: 'Open the door', art: 'reveal',
      text: ['You open the door.', 'It is Mrs. Chen, your neighbor. She has a round paper lantern.', 'The “Paper Man” is only a lantern!', 'At one o’clock, Mom comes home. She opens the box.', 'It is a cake. “Happy birthday!”'] },
    { id: 'you', name: 'Your turn', art: 'cake' }
  ];

  /* ---------- ITEMS ---------- */
  /* mc: q, a = correct, x = wrong options. after = hotspot that must be read first. scene = where it appears. */
  G.MC = [
    { id: 'bat', scene: 'bed', after: 'note', q: 'Read Mom’s note. Where are the batteries?', a: 'in the kitchen', x: ['in the drawer', 'under the bed', 'next to the window'], hint: 'Look at the note again. Find the word “batteries.”' },
    { id: 'when', scene: 'hall', after: 'story', q: 'When does the Paper Man walk?', a: 'at midnight', x: ['in the morning', 'after school', 'at lunch'], hint: 'Read Grandma’s story. “He walks at ___.”' },
    { id: 'tom', scene: 'kit', after: 'cal', q: 'What is tomorrow, December 2?', a: 'your birthday', x: ['a school day', 'Mom’s birthday', 'Mochi’s birthday'], hint: 'Look at the calendar. What does it say on December 2?' },
    { id: 'time', scene: 'kit', after: 'phone', listen: true, q: 'Listen to the message. When does Mom come home?', a: 'at one o’clock', x: ['at twelve thirty', 'at eleven o’clock', 'in the morning'], hint: 'Listen again. “I come home at … not twelve thirty.”' },
    { id: 'who', scene: 'kit', after: 'phone', listen: true, q: 'Listen to the message. Who will check on you?', a: 'Mrs. Chen', x: ['Grandma', 'the Paper Man', 'a police officer'], hint: 'Listen again. She lives upstairs.' },
    { id: 'door', scene: 'door', after: 'slip', q: 'Who is at the door?', a: 'Mrs. Chen, your neighbor', x: ['the Paper Man', 'Mom', 'a police officer'], hint: 'Read the paper under the door. “It is … from 3B.”' },
    { id: 'face', scene: 'door', after: 'slip', q: 'Why is the face white and round?', a: 'It is a paper lantern.', x: ['It is a mask.', 'It is the moon.', 'It is a plate.'], hint: 'Read the paper again. “I have a paper …”' }
  ];
  /* find: tap the right thing in the picture (spatial words). The three drawers are drawn in kitchen art. */
  G.FIND = { id: 'drawer', scene: 'kit', q: 'Mom’s note says the batteries are in the kitchen. They are in the drawer next to the fridge. Tap that drawer.',
    a: 'dA', opts: { dA: 'the drawer next to the fridge', dB: 'the drawer under the sink', dC: 'the drawer next to the stove' }, hint: 'The fridge is the big white box. Find the drawer next to it.',
    got: ['You open the drawer. There are batteries!', 'You put them in the flashlight. Click! Light!'] };
  /* typed spelling: the voice says the WHOLE sentence; the screen hides the word with one blank per letter. */
  G.SPELL = [
    { id: 'sb', scene: 'bed', after: 'drawer', pre: 'The flashlight needs', w: 'batteries', post: '.' },
    { id: 'sn', scene: 'door', after: 'slip', pre: 'Mrs. Chen lives upstairs. She is your', w: 'neighbor', post: '.' }
  ];
  /* opinion: never wrong. */
  G.OP = { id: 'tap', scene: 'hall', after: 'sound', q: 'What makes the sound “tap, tap, tap”? What do you think?',
    opts: ['the Paper Man', 'Mochi the cat', 'the rain', 'a mouse'], think: 'Good guess! Thinking question: what sounds do you hear at night in your home?' };
  /* written (Mr. Toby's ✓ / ✗ via marks.js) */
  G.WRITE = [
    { id: 'w1', q: 'Write to Mrs. Chen. Say thank you.', frame: 'Dear Mrs. Chen, thank you for ___ .', min: 6,
      bank: { 'Things': ['the lantern', 'the light', 'the note', 'your help'], 'Words': ['coming', 'checking on me', 'because', 'I was scared', 'kind'] } },
    { id: 'w2', q: 'Your room. What is in your bedroom at home?', frame: 'In my bedroom, there is a ___ . There are ___ .', min: 8,
      bank: { 'Things': ['a bed', 'a lamp', 'a window', 'a desk', 'a clock', 'a drawer'], 'More things': ['books', 'shoes', 'pictures', 'clothes'], 'Where': ['next to', 'under', 'on', 'in'] } }
  ];
  G.MINW = function (it) { return it.min || 6; };
  G.wOk = function (it, a) { a = String(a || '').trim(); if (!a || a.indexOf('___') >= 0) return false; return a.split(/\s+/).filter(Boolean).length >= G.MINW(it); };

  G.QUIPS = ['Mrrow? Look again.', 'Mochi thinks… not that one.', 'Hmm. Read it one more time.', 'Close! Mochi believes in you.', 'Try again. You can do it.'];

  /* ---------- SCORE (fair: any try = 1; written counts when long enough and not ✗-ed) ---------- */
  G.ids = function () { var o = []; G.MC.forEach(function (m) { o.push('m.' + m.id); }); o.push('f.' + G.FIND.id); G.SPELL.forEach(function (s) { o.push('s.' + s.id); }); o.push('o.' + G.OP.id); G.WRITE.forEach(function (w) { o.push('w.' + w.id); }); return o; };
  G.max = function () { return G.ids().length; };
  G.score = function (ST, marks, offK) {
    ST = ST || {}; var R = ST.R || {}, n = 0;
    G.MC.forEach(function (m) { if (R['m.' + m.id] && R['m.' + m.id].done) n++; });
    if (R['f.' + G.FIND.id] && R['f.' + G.FIND.id].done) n++;
    G.SPELL.forEach(function (s) { if (R['s.' + s.id] && R['s.' + s.id].done) n++; });
    if (ST.op && ST.op[G.OP.id]) n++;
    var w = 0; G.WRITE.forEach(function (it) { var a = (ST.W || {})[it.id]; if (G.wOk(it, a) && !(offK && offK(marks || {}, it.id, String(a).trim()))) { n++; w++; } });
    return { score: n, max: G.max(), core: n, written: w };
  };

  /* ---------- every line a student can see (for 🌐 Pre-translate) ---------- */
  G.DIRS = {
    intro: 'Learn the tools first. Tap 🔊 to listen. Tap a word to see it in your language.',
    start: 'Start the game',
    bag: 'Your Word Bag. Every new word goes here.',
    next: 'Go to the next room',
    you: 'Write two answers. Use the sentence frame and the word box.',
    done: 'You finished this part.',
    find: 'Tap the right drawer in the picture.',
    spell: 'Listen. Type the missing word.',
    listen: 'Listen to the message. The words are not on the screen. Then answer.',
    story: 'Read Grandma’s story.'
  };
  G.lines = function () {
    var L = [];
    function add(s) { if (s && L.indexOf(s) < 0) L.push(s); }
    G.WORDS.forEach(function (w) { add(w.w); add(w.d); });
    G.SCENES.forEach(function (sc) { (sc.text || []).forEach(add); add(sc.name); add(sc.dir); (sc.story || []).forEach(add); (sc.voicemail || []).forEach(add);
      (sc.hs || []).forEach(function (h) { (h.s || []).forEach(add); (h.note || []).forEach(add); }); });
    G.MC.forEach(function (m) { add(m.q); add(m.a); m.x.forEach(add); add(m.hint); });
    add(G.FIND.q); add(G.FIND.hint); G.FIND.got.forEach(add);
    G.SPELL.forEach(function (s) { add(s.pre + ' ' + s.w + s.post); });
    add(G.OP.q); G.OP.opts.forEach(add); add(G.OP.think);
    G.WRITE.forEach(function (w) { add(w.q); add(w.frame); });
    G.QUIPS.forEach(add);
    Object.keys(G.DIRS).forEach(function (k) { add(G.DIRS[k]); });
    return L;
  };

  window.GAMES = window.GAMES || {};
  window.GAMES[G.key] = G;
})();

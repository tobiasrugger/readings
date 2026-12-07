/* talk/content.js — T-545 (Dec 2026). "Get ready to talk with Mr. Toby."
   One page for any story: ?story=tyma | reel05. Students get ready for a short talk at Mr. Toby's desk:
   the characters, the setting, the events, the pictures, one new word.
   window.RF.DAY[101|103] is built from the chosen story (same shape the reflect engine uses, so talk.js = reflect.js adapted).
   ELD 101: tap chips fill the blank (word bank too). ELD 103: word bank only, students type.
   Nothing is marked wrong (it is practice for talking). Every part done = 1 point; optional parts never count.
   To add a story: one entry in STORIES (pics = where its pictures come from).
   T-552 (Dec 7): VERSIONS beside the long one (never edits it). ?v=2 = "Fewer sentences" (5 sentences + say them, any story);
   ?v=3 = "Tap first, then write" (Story Reel only: tap the characters, tap the places, put 3 stills in order, flip a word card,
   then a 3-sentence talk card + say it). Each version saves its own row: unit talk-<story>-v2 / -v3, slug talk/<story>-v2 / -v3. */
(function () {
var STORIES = {
  tyma: {
    title: 'Thank You, Ma’am', course: '103', level: 103, href: '/readings/thank-you-maam/',
    author: 'Langston Hughes is the author of this story.',
    pics: { kind: 'tyma', page: '/readings/thank-you-maam/', keys: ['part1', 'part2', 'part3'] },
    picQ: ['Part 1 · The purse', 'Part 2 · Inside her room', 'Part 3 · Dinner and the door'],
    people: ['Mrs. Luella Bates Washington Jones', 'Roger', 'a large woman', 'a teenage boy'],
    peopleChips: ['Mrs. Jones and Roger', 'a woman and a boy'],
    describe: [
      { who: 'Mrs. Jones', words: ['big', 'strong', 'tough', 'kind', 'tired', 'brave', 'not afraid', 'generous'] },
      { who: 'Roger', words: ['young', 'thin', 'hungry', 'frail', 'ashamed', 'surprised', 'quiet', 'poor'] }
    ],
    places: ['a big American city', 'a dark street', 'Mrs. Jones’s room', 'her kitchenette', 'late at night', 'around eleven o’clock'],
    placeChips: ['a big city, late at night', 'a dark street and her room'],
    events: {
      first: ['Roger tries to steal her purse', 'the strap breaks', 'Roger falls down', 'she kicks him', 'she holds him by his shirt'],
      then: ['she takes him to her home', 'he washes his face', 'she cooks dinner', 'they eat lima beans, ham and cake', 'she tells him she did bad things too'],
      end: ['she gives him ten dollars', 'he says “Thank you, ma’am”', 'he leaves', 'he never sees her again']
    },
    words: ['purse', 'stoop', 'frail', 'half nelson', 'blue suede shoes', 'icebox', 'presentable', 'ashamed', 'trust', 'latch']
  },
  reel05: {
    title: 'Story Reel 5: Where Is Room 318?', course: '101', level: 101, href: '/readings/reel-v2/ep05/',
    pics: { kind: 'reel', page: '/readings/reel-v2/ep05/index.html', scenes: [0, 2, 5] },
    picQ: ['The hallway', 'The stairs and the map', 'Room 318'],
    people: ['Linh', 'Paolo', 'Jun', 'Mateo'],
    peopleChips: ['Linh and Paolo', 'Linh, Paolo and Jun', 'Linh and Jun'],
    describe: [
      { who: 'Linh', words: ['lost', 'nervous', 'new', 'happy', 'on time'] },
      { who: 'Jun', words: ['nice', 'helpful', 'smart', 'friendly'] }
    ],
    places: ['school', 'the hallway', 'the stairs', 'upstairs', 'the third floor', 'Room 318', 'Room 118', 'after lunch'],
    placeChips: ['school, after lunch', 'the hallway and the stairs', 'school, on the third floor'],
    events: {
      first: ['Linh is lost', 'Linh asks Paolo', 'Paolo says Room 118', 'Linh goes to Room 118'],
      then: ['Linh goes back to the stairs', 'Jun shows her the map', 'Linh goes upstairs', 'Linh turns right'],
      end: ['Linh finds Room 318', 'Linh is on time', 'Linh says thank you to Jun', 'Linh can read the map']
    },
    words: ['upstairs', 'downstairs', 'straight', 'left', 'right', 'floor', 'map', 'hallway', 'lost', 'destination'],
    /* T-552 v3 only */
    v3: {
      scenes: [0, 2, 4, 5],
      cast: ['linh', 'jun', 'paolo', 'amira', 'mateo'],
      places: [['sp0', 'the hallway'], ['sp1', 'the stairs'], ['sp2', 'the third floor'], ['sp3', 'Room 318']],
      order: [['sp0', 'Linh asks Paolo: “How do I get to Room 318?”'], ['sp1', 'Jun shows Linh the map.'], ['sp3', 'Linh is in Room 318. She is on time!']],
      words: [['upstairs', 'to a higher floor'], ['downstairs', 'to a lower floor'], ['left', 'the side of your left hand'], ['right', 'the side of your right hand'], ['straight', 'forward, not left and not right'], ['map', 'a picture that shows where places are']],
      about: ['Linh. She is lost at school', 'Linh and Jun', 'a new student and a map']
    }
  }
};
var QS = new URLSearchParams(location.search);
var KEY = STORIES[QS.get('story')] ? QS.get('story') : 'tyma';
var S = STORIES[KEY];
var VER = QS.get('v') === '3' && S.v3 ? 3 : QS.get('v') === '2' || QS.get('v') === '3' ? 2 : 1;
var SUFFIX = VER > 1 ? '-v' + VER : '';
if (VER === 3) S = Object.assign({}, S, { pics: Object.assign({}, S.pics, { scenes: S.v3.scenes }) });

function chipsOrBank(list, label) { var b = {}; b[label] = list; return b; }
function build(lv) {
  if (VER === 2) return build2(lv);
  if (VER === 3) return build3(lv);
  var is101 = lv === 101, steps = [];
  function fr(o) { if (!is101) delete o.chips; return o; }
  steps.push({ id: 'who', label: 'Characters', pic: 'people',
    dir: 'Mr. Toby will ask you about the story. Get ready to tell him! First: who is in the story?',
    items: [
      fr({ k: 'c1', type: 'frame', q: 'Who are the main characters?', pre: 'The main characters are', post: '.', min: is101 ? 2 : 3,
        chips: S.peopleChips, bank: chipsOrBank(S.people, 'People') }),
      fr({ k: 'c2', type: 'frame', q: 'Describe ' + S.describe[0].who + '.', pre: S.describe[0].who + ' is', post: '.', min: is101 ? 1 : 2,
        chips: S.describe[0].words.slice(0, 4), bank: chipsOrBank(S.describe[0].words, 'Words') }),
      fr({ k: 'c3', type: 'frame', q: 'Describe ' + S.describe[1].who + '.', pre: S.describe[1].who + ' is', post: '.', min: is101 ? 1 : 2,
        chips: S.describe[1].words.slice(0, 4), bank: chipsOrBank(S.describe[1].words, 'Words') })
    ] });
  steps.push({ id: 'where', label: 'Setting', pic: 'place',
    dir: 'The setting is WHERE and WHEN the story happens.',
    items: [
      fr({ k: 's1', type: 'frame', q: 'Where and when does the story happen?', pre: 'The story happens in', post: '.', min: is101 ? 1 : 3,
        chips: S.placeChips, bank: chipsOrBank(S.places, 'Places and times') })
    ] });
  steps.push({ id: 'what', label: 'Events', pic: 'events',
    dir: 'Events are what happens in the story. Tell the story in three parts: first, then, at the end.',
    items: [
      fr({ k: 'e1', type: 'frame', q: 'What happens first?', pre: 'First,', post: '.', min: 3, chips: S.events.first.slice(0, 3), bank: chipsOrBank(S.events.first, 'Ideas') }),
      fr({ k: 'e2', type: 'frame', q: 'What happens next?', pre: 'Then,', post: '.', min: 3, chips: S.events.then.slice(0, 3), bank: chipsOrBank(S.events.then, 'Ideas') }),
      fr({ k: 'e3', type: 'frame', q: 'What happens at the end?', pre: 'At the end,', post: '.', min: 3, chips: S.events.end.slice(0, 3), bank: chipsOrBank(S.events.end, 'Ideas') })
    ] });
  steps.push({ id: 'pics', label: 'The pictures', pic: 'pics',
    dir: 'Look at each picture. Mr. Toby will ask you: what do you see? Say it out loud, then write it.',
    items: S.picQ.map(function (t, i) {
      return { k: 'p' + (i + 1), type: 'frame', pic: 'sp' + i, q: t + ': what do you see in this picture?', pre: 'In this picture, I see', post: '.', min: is101 ? 2 : 5,
        bank: is101 ? chipsOrBank(S.people.concat(S.places.slice(0, 4)), 'Words') : null };
    }) });
  steps.push({ id: 'word', label: 'One new word', pic: 'word',
    dir: 'Choose one new word from the story. Be ready to say it and tell Mr. Toby what it means.',
    items: [
      fr({ k: 'w1', type: 'frame', q: 'Which new word did you learn?', pre: 'A new word I learned is', post: '.', min: 1, chips: S.words.slice(0, 5), bank: chipsOrBank(S.words, 'Story words') }),
      { k: 'w2', type: 'frame', q: 'What does it mean?', pre: 'It means', post: '.', min: is101 ? 2 : 3 }
    ] });
  steps.push({ id: 'done', label: 'Ready!', type: 'done', pic: 'ready',
    dir: 'You are ready to talk with Mr. Toby! Say your sentences out loud one more time. Then tell Mr. Toby: “I am ready to talk.”',
    items: [ { k: 'q', type: 'free', opt: true, q: 'Is there a part of the story you don’t understand? Write it here and ask Mr. Toby. (You can skip this.)', min: 1 } ] });
  steps.forEach(function (st) { st.items.forEach(function (it) { if (it.bank === null) delete it.bank; }); });
  return { title: 'Get ready to talk with Mr. Toby', sub: S.title + ' · ' + (is101 ? 'ELD 101' : 'ELD 103'), steps: steps };
}
/* ---------- T-552 v2: Fewer sentences — 5 sentences, then say them ---------- */
function sayStep(is101) {
  return { id: 'say', label: 'Say it', pic: 'ready',
    dir: 'Now say your sentences out loud. Tap 🎤, read them, then tap Stop. Listen to yourself!',
    items: [ { k: 'say', type: 'say', q: 'Read your sentences out loud. Record yourself.' } ] };
}
function readyStep() {
  return { id: 'done', label: 'Ready!', type: 'done', pic: 'ready',
    dir: 'You are ready to talk with Mr. Toby! Tell Mr. Toby: “I am ready to talk.”',
    items: [ { k: 'q', type: 'free', opt: true, q: 'Is there a part of the story you don’t understand? Write it here and ask Mr. Toby. (You can skip this.)', min: 1 } ] };
}
function build2(lv) {
  var is101 = lv === 101, steps = [];
  function fr(o) { if (!is101) delete o.chips; return o; }
  steps.push({ id: 'who', label: 'Who and where', pic: 'people',
    dir: 'Mr. Toby will ask you about the story. First, write two sentences: who is in the story, and where it happens.',
    items: [
      fr({ k: 'c1', type: 'frame', q: 'Who are the main characters?', pre: 'The main characters are', post: '.', min: is101 ? 2 : 3,
        chips: S.peopleChips, bank: chipsOrBank(S.people, 'People') }),
      fr({ k: 's1', type: 'frame', q: 'Where and when does the story happen?', pre: 'The story happens in', post: '.', min: is101 ? 1 : 3,
        chips: S.placeChips, bank: chipsOrBank(S.places, 'Places and times') })
    ] });
  steps.push({ id: 'what', label: 'What happens', pic: 'events',
    dir: 'Tell the story in two sentences: what happens first, and what happens at the end.',
    items: [
      fr({ k: 'e1', type: 'frame', pic: 'sp0', q: 'What happens first?', pre: 'First,', post: '.', min: 3, chips: S.events.first.slice(0, 3), bank: chipsOrBank(S.events.first, 'Ideas') }),
      fr({ k: 'e3', type: 'frame', pic: 'sp2', q: 'What happens at the end?', pre: 'At the end,', post: '.', min: 3, chips: S.events.end.slice(0, 3), bank: chipsOrBank(S.events.end, 'Ideas') })
    ] });
  steps.push({ id: 'word', label: 'My new word', pic: 'word',
    dir: 'Choose one new word from the story. Be ready to say it and tell Mr. Toby what it means.',
    items: [ fr({ k: 'w1', type: 'frame', q: 'Which new word did you learn?', pre: 'A new word I learned is', post: '.', min: 1, chips: S.words.slice(0, 5), bank: chipsOrBank(S.words, 'Story words') }) ] });
  steps.push(sayStep(is101));
  steps.push(readyStep());
  steps.forEach(function (st) { st.items.forEach(function (it) { if (it.bank === null) delete it.bank; }); });
  return { title: 'Get ready to talk with Mr. Toby', sub: S.title + ' · ' + (is101 ? 'ELD 101' : 'ELD 103') + ' · short', steps: steps };
}
/* ---------- T-552 v3: Tap first, then write 3 sentences (Story Reel) ---------- */
function build3(lv) {
  var V = S.v3, steps = [];
  function picked(P, k) { return ((P || {}).p || {})[k] || []; }
  function names(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
  steps.push({ id: 'who', label: 'Who', pic: 'people',
    dir: 'Mr. Toby will ask you about the story. First: who are the main characters? Tap two people.',
    items: [ { k: 'who', type: 'pick', q: 'Who are the main characters? Tap 2.', need: 2, max: 2, cols: 5, sayPre: 'The main characters are',
      choices: V.cast.map(function (id) { return { t: id.charAt(0).toUpperCase() + id.slice(1), pic: 'cast_' + id }; }) } ] });
  steps.push({ id: 'where', label: 'Where', pic: 'place',
    dir: 'The story happens at school. Where does Linh go? Tap 2 places.',
    items: [ { k: 'where', type: 'pick', q: 'Where does Linh go in the story? Tap 2.', need: 2, max: 2, cols: 4, sayPre: 'In the story, Linh goes to',
      choices: V.places.map(function (p) { return { t: p[1], pic: p[0] }; }) } ] });
  steps.push({ id: 'what', label: 'What happens', pic: 'events',
    dir: 'What happens first? Then? At the end? Put the pictures in order: tap a picture, and it goes in the next box.',
    items: [ { k: 'ord', type: 'order', q: 'Put the story in order: 1, 2, 3.',
      cards: V.order.map(function (o) { return { pic: o[0], t: o[1] }; }), labels: ['First', 'Then', 'At the end'] } ] });
  steps.push({ id: 'word', label: 'My word', pic: 'word',
    dir: 'Tap a word card to see what it means. Choose one new word to tell Mr. Toby.',
    items: [ { k: 'word', type: 'pick', q: 'Choose your new word.', need: 1, max: 1, cols: 3, meaning: true,
      choices: V.words.map(function (w) { return { t: w[0], m: w[1], pic: 'w_' + w[0] }; }) } ] });
  steps.push({ id: 'card', label: 'Talk card', pic: 'ready',
    dir: 'Now write your talk card: three short sentences. Tap an idea or type.',
    items: [
      { k: 'k1', type: 'frame', q: 'What is the story about?', pre: 'This story is about', post: '.', min: 1,
        chips: function (P) { var a = picked(P, 'who'); return (a.length ? [names(a)] : []).concat(V.about.filter(function (x) { return x !== names(a); })); } },
      { k: 'k2', type: 'frame', q: 'What happens at the end?', pre: 'At the end,', post: '.', min: 3, chips: S.events.end.slice(0, 3) },
      { k: 'k3', type: 'frame', q: 'What is your new word?', pre: 'My new word is', post: '.', min: 1,
        chips: function (P) { var a = picked(P, 'word'); return a.length ? a : V.words.slice(0, 3).map(function (w) { return w[0]; }); } }
    ] });
  steps.push(sayStep(true));
  steps.push(readyStep());
  return { title: 'Get ready to talk with Mr. Toby', sub: S.title + ' · ELD 101 · tap first', steps: steps };
}
var DAY = { 101: build(101), 103: build(103) };

function words(s) { return String(s || '').trim().split(/\s+/).filter(function (w) { return /[A-Za-z0-9À-￿]/.test(w); }); }
function fullText(it, P) { var t = String(((P || {}).t || {})[it.k] || '').trim(); if (!t) return ''; return it.type === 'frame' ? (it.pre + ' ' + t.replace(/[.!?]+$/, '') + (it.post || '')) : t; }
function raw(it, P) { return String(((P || {}).t || {})[it.k] || '').trim(); }
function itemDone(it, P) {
  P = P || {};
  if (it.type === 'frame' || it.type === 'free') return words(((P.t || {})[it.k]) || '').length >= (it.min || 1);
  if (it.type === 'pick') return ((P.p || {})[it.k] || []).length >= (it.need || 1);
  if (it.type === 'order' || it.type === 'say') return !!((P.r || {})[it.k]);
  return false;
}
function score(kind, lv, P, marks, off) {
  var C = DAY[lv] || DAY[S.level], s = 0, mx = 0, parts = {};
  C.steps.forEach(function (st) {
    var a = 0, b = 0;
    st.items.forEach(function (it) {
      if (it.opt) return; b += 1;
      var got = itemDone(it, P) ? 1 : 0;
      if (got && off && marks && off(marks, it.k, raw(it, P))) got = 0;
      a += got;
    });
    parts[st.id] = [a, b]; s += a; mx += b;
  });
  return { score: s, max: mx, core: s, parts: parts };
}
function written(kind, lv, P) {
  var C = DAY[lv] || DAY[S.level], out = [];
  C.steps.forEach(function (st) { st.items.forEach(function (it) { if (it.type === 'frame' || it.type === 'free') { var a = fullText(it, P); if (a) out.push({ key: it.k, q: it.q, a: a, raw: raw(it, P), it: it, step: st }); } }); });
  return out;
}
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

window.RF = { DAY: DAY, SEM: DAY, FACES: { 101: [], 103: [] }, STORIES: STORIES, STORY: S, KEY: KEY, build: build, VER: VER, SUFFIX: SUFFIX,
  score: score, written: written, fullText: fullText, raw: raw, itemDone: itemDone, words: words, today: today,
  levelOf: function () { return S.level; }, term: function () { return ''; }, termName: function () { return ''; }, termStart: function () { return ''; },
  TABLE: 'eld103_donow', SCALES: [] };
})();

/* reflect/content.js — T-538 (Dec 7 2026). Every word students see on the reflection pages, both levels, both kinds.
   window.RF.day[101|103] = quick reflection ("How did I do today?") — pushed on the days Mr. Toby chooses.
   window.RF.sem[101|103] = semester reflection.
   RF.score(kind, level, payload, marks, off) is shared by the student pages, the dashboard and print.html.
   Item types: scale (4 faces) · grow (3 plants) · pick (picture/word cards, need = how many count) · frame (sentence with a blank,
   chips fill it on ELD 101, word bank on ELD 103) · free (open writing, min words) · look (the look-back box, no points).
   opt:true = optional, never counts and never lowers a score. Nothing here is ever marked wrong: it is all opinion. */
(function () {
var FACES = {
  101: ['Not good', 'OK', 'Good', 'Great!'],
  103: ['Poor', 'Okay', 'Good', 'Excellent']
};
var GROW = ['A little', 'Some', 'A lot!'];
var CAN3 = ['Not yet', 'A little', 'Yes, I can!'];

/* picture cards for goals (pic = RF_ART key) */
var GOALS = [
  { t: 'put my phone away', pic: 'gPhone' },
  { t: 'ask a question', pic: 'gHand' },
  { t: 'speak more English', pic: 'gSpeak' },
  { t: 'help a classmate', pic: 'gHelp' },
  { t: 'finish my work', pic: 'gFinish' },
  { t: 'come to class on time', pic: 'gClock' },
  { t: 'read more', pic: 'gRead' },
  { t: 'listen carefully', pic: 'gListen' }
];
var CLASSW = [
  { t: 'quiet', pic: 'wQuiet' }, { t: 'noisy', pic: 'wNoisy' }, { t: 'kind', pic: 'wKind' }, { t: 'fun', pic: 'wFun' },
  { t: 'focused', pic: 'wFocused' }, { t: 'distracted', pic: 'wDistracted' }, { t: 'helpful', pic: 'wHelpful' }, { t: 'tired', pic: 'wTired' }
];

var DAY = {
  101: {
    title: 'How did I do today?', sub: 'ELD 101 · Reflection',
    steps: [
      { id: 'me', label: 'Me today', pic: 'think', dir: 'Think about today. Tap one face for each question. There are no wrong answers.',
        items: [
          { k: 'focus', type: 'scale', q: 'How was my focus today?', pic: 'focus', hint: 'Focus = my eyes and my brain are on the work.' },
          { k: 'behave', type: 'scale', q: 'How was my behavior today? Was I respectful?', pic: 'behave', hint: 'Respectful = kind to people, I listen, I follow the rules.' },
          { k: 'effort', type: 'scale', q: 'How hard did I work today?', pic: 'effort', hint: 'Work hard = I try, even when it is difficult.' }
        ] },
      { id: 'cls', label: 'Our class', pic: 'cls', dir: 'Now think about our whole class today.',
        items: [
          { k: 'cls', type: 'scale', q: 'How was our class today?', pic: 'cls' },
          { k: 'clsw', type: 'pick', q: 'Our class was ___ today. Choose one or two words.', choices: CLASSW, need: 1, max: 2, cols: 4 }
        ] },
      { id: 'learn', label: 'I learned', pic: 'learn', dir: 'Finish the sentence. Tap an idea, or write your own.',
        items: [
          { k: 'learn', type: 'frame', q: 'What did I do or learn today?', pre: 'Today I', post: '.', min: 2,
            chips: ['learned new words', 'read a story', 'spoke English with a partner', 'asked a question', 'helped a classmate', 'wrote sentences', 'listened to English', 'tried something hard'] }
        ] },
      { id: 'goal', label: 'Next time', pic: 'goal', dir: 'Choose one goal for next class.',
        items: [
          { k: 'goal', type: 'pick', q: 'Next class, I will ___.', choices: GOALS, need: 1, max: 1, cols: 4 }
        ] },
      { id: 'done', label: 'Finish', type: 'done', pic: 'growth', dir: 'Great job thinking about your day!',
        items: [
          { k: 'note', type: 'free', opt: true, private: true, q: 'Is there something Mr. Toby should know? (Only Mr. Toby sees this. You can skip it.)', min: 1 }
        ] }
    ]
  },
  103: {
    title: 'How did I do today?', sub: 'ELD 103 · Reflection',
    steps: [
      { id: 'me', label: 'Me today', pic: 'think', dir: 'Be honest with yourself. Choose one face for each question. Every honest answer is a good answer.',
        items: [
          { k: 'focus', type: 'scale', q: 'How focused was I today? Did I stay on task?', pic: 'focus', hint: 'On task = doing the work, not the phone or side talk.' },
          { k: 'behave', type: 'scale', q: 'How respectful was I to my classmates and teacher?', pic: 'behave', hint: 'Respectful = I listened, I was kind, I helped the class work.' },
          { k: 'effort', type: 'scale', q: 'How much effort did I put into my work?', pic: 'effort', hint: 'Effort = I kept trying, even when it was hard.' }
        ] },
      { id: 'cls', label: 'Our class', pic: 'cls', dir: 'Now think about our whole class today.',
        items: [
          { k: 'cls', type: 'scale', q: 'How did our class work together today?', pic: 'cls' },
          { k: 'clsw', type: 'pick', q: 'Our class was ___ today. Choose one or two words.', choices: CLASSW, need: 1, max: 2, cols: 4 },
          { k: 'better', type: 'frame', q: 'What would make our class better?', pre: 'Our class would be better if', post: '.', min: 3,
            bank: { 'People': ['we', 'everyone', 'students', 'Mr. Toby'], 'Actions': ['listened to each other', 'put our phones away', 'helped each other', 'spoke more English', 'were on time', 'asked more questions'] } }
        ] },
      { id: 'learn', label: 'I learned', pic: 'learn', dir: 'Fill in the blanks. Use the word bank if you need help.',
        items: [
          { k: 'learn', type: 'frame', q: 'What did you learn today?', pre: 'Today I learned', post: '.', min: 3,
            bank: { 'Language': ['new vocabulary', 'the past tense', 'how to write a topic sentence', 'how to find evidence', 'how to write a summary'], 'Ideas': ['about a character', 'about the story', 'about my classmates', 'something about myself'] } },
          { k: 'proud', type: 'frame', q: 'What are you proud of today?', pre: 'I am proud that I', post: '.', min: 2,
            bank: { 'Actions': ['participated', 'finished my work', 'asked for help', 'helped a classmate', 'read carefully', 'spoke English the whole time', 'did not give up'] } }
        ] },
      { id: 'goal', label: 'Next time', pic: 'goal', dir: 'Set one goal for next class, and say why.',
        items: [
          { k: 'goal', type: 'frame', q: 'What is your goal for next class?', pre: 'Next class I will', post: '.', min: 2,
            bank: { 'Goals': ['put my phone away', 'ask for help', 'participate more', 'finish my work on time', 'speak more English', 'read more carefully', 'take better notes'] } },
          { k: 'why', type: 'frame', q: 'Why will this goal help you?', pre: 'This will help me because', post: '.', min: 3,
            bank: { 'Reasons': ['I want to improve my English', 'I will learn more', 'my grade will go up', 'I can focus better', 'I will feel more confident'] } }
        ] },
      { id: 'done', label: 'Finish', type: 'done', pic: 'growth', dir: 'Thank you for reflecting honestly.',
        items: [
          { k: 'note', type: 'free', opt: true, private: true, q: 'Is there something Mr. Toby should know? (Only Mr. Toby sees this. You can skip it.)', min: 1 }
        ] }
    ]
  }
};

var CAN = {
  101: ['I can introduce myself.', 'I can say the alphabet and spell my name.', 'I can count to 100 in English.', 'I can talk about my classes and my school.',
    'I can ask a classmate a question.', 'I can read a short story.', 'I can write three sentences about me.', 'I can understand Mr. Toby’s directions.'],
  103: ['I can write a paragraph with a topic sentence.', 'I can find evidence in a story.', 'I can talk about a story with a partner.', 'I can use the past tense correctly.',
    'I can guess a new word from context.', 'I can give my opinion with a reason.', 'I can read a long story and follow it.', 'I can write a summary of a story.']
};
function canItems(lv) { return CAN[lv].map(function (q, i) { return { k: 'can' + i, type: 'grow', q: q, labels: CAN3, cando: true }; }); }

var SEM = {
  101: {
    title: 'My semester', sub: 'ELD 101 · Semester reflection',
    steps: [
      { id: 'back', label: 'Look back', pic: 'calendar', dir: 'Look back at your semester. Then answer with one face for each question.',
        items: [
          { k: 'look', type: 'look' },
          { k: 'sFocus', type: 'scale', q: 'This semester, how was my focus?', pic: 'focus' },
          { k: 'sBehave', type: 'scale', q: 'This semester, how was my behavior?', pic: 'behave' },
          { k: 'sEffort', type: 'scale', q: 'This semester, how hard did I work?', pic: 'effort' },
          { k: 'grow', type: 'grow', q: 'How much did my English grow?', labels: GROW }
        ] },
      { id: 'can', label: 'I can', pic: 'growth', dir: 'Read each sentence. Tap Not yet, A little, or Yes, I can!', items: canItems(101) },
      { id: 'proud', label: 'Proud & hard', pic: 'proud', dir: 'Finish each sentence. Tap an idea, or write your own.',
        items: [
          { k: 'proud', type: 'frame', q: 'What am I proud of?', pre: 'I am proud of', post: '.', min: 2, recent: true,
            chips: ['my Story Reel work', 'my recordings', 'my writing', 'learning new words', 'speaking English in class', 'helping my classmates', 'coming to class every day'] },
          { k: 'hard', type: 'frame', q: 'What was hard for me?', pre: 'It was hard for me to', post: '.', min: 2,
            chips: ['speak English', 'spell words', 'read long stories', 'write sentences', 'understand listening', 'focus in class', 'come on time', 'use my phone less'] }
        ] },
      { id: 'next', label: 'Next semester', pic: 'goal', dir: 'Choose two goals for next semester.',
        items: [
          { k: 'goals', type: 'pick', q: 'Next semester, I will ___. Choose two.', choices: GOALS, need: 2, max: 2, cols: 4 }
        ] },
      { id: 'letter', label: 'Letter to me', pic: 'letter', dir: 'Write a short letter to yourself. You will read it in June!',
        items: [
          { k: 'l1', type: 'frame', q: 'Dear future me,', pre: 'This semester I learned', post: '.', min: 2,
            chips: ['a lot of new words', 'how to introduce myself', 'how to read stories', 'how to ask questions', 'how to write sentences'] },
          { k: 'l2', type: 'frame', q: 'How do I feel?', pre: 'I feel happy because', post: '.', min: 2,
            chips: ['my English is better', 'I have new friends', 'I like my class', 'I can speak more', 'I worked hard'] },
          { k: 'l3', type: 'frame', q: 'What do I want?', pre: 'Next semester I want to', post: '.', min: 2,
            chips: ['speak more English', 'read harder stories', 'write longer paragraphs', 'make more friends', 'get a better grade'] }
        ] },
      { id: 'done', label: 'Finish', type: 'done', pic: 'proud', dir: 'You finished your semester reflection!',
        items: [ { k: 'note', type: 'free', opt: true, private: true, q: 'Is there something Mr. Toby should know? (Only Mr. Toby sees this. You can skip it.)', min: 1 } ] }
    ]
  },
  103: {
    title: 'My semester', sub: 'ELD 103 · Semester reflection',
    steps: [
      { id: 'back', label: 'Look back', pic: 'calendar', dir: 'Look back at your semester: your reflections and the work you finished. Then rate yourself honestly.',
        items: [
          { k: 'look', type: 'look' },
          { k: 'sFocus', type: 'scale', q: 'This semester, how focused was I?', pic: 'focus' },
          { k: 'sBehave', type: 'scale', q: 'This semester, how respectful was I?', pic: 'behave' },
          { k: 'sEffort', type: 'scale', q: 'This semester, how much effort did I give?', pic: 'effort' },
          { k: 'grow', type: 'grow', q: 'How much did my English grow?', labels: GROW },
          { k: 'change', type: 'frame', q: 'What changed in you?', pre: 'The biggest change in me this semester is that', post: '.', min: 4,
            bank: { 'Ideas': ['I speak more in class', 'I read faster', 'I am more confident', 'I write longer paragraphs', 'I ask for help', 'I understand more English'] } }
        ] },
      { id: 'can', label: 'I can', pic: 'growth', dir: 'Read each sentence. Choose Not yet, A little, or Yes, I can!', items: canItems(103) },
      { id: 'proud', label: 'Proud & hard', pic: 'proud', dir: 'Write a few sentences for each question. Use the example if you need help.',
        items: [
          { k: 'proud', type: 'free', q: 'What work are you most proud of this semester? Why?', min: 15, recent: true,
            example: 'I am most proud of my summary of “The Landlady.” It was hard because the story was long, but I used evidence and wrote a strong topic sentence. I did not give up.' },
          { k: 'hard', type: 'free', q: 'What was the hardest thing for you this semester? What did you do about it?', min: 15,
            example: 'The hardest thing for me was speaking in front of the class. I was nervous. I practiced with a partner first, and then it was easier.' }
        ] },
      { id: 'next', label: 'Next semester', pic: 'goal', dir: 'Set two goals for next semester. Make them specific.',
        items: [
          { k: 'g1', type: 'frame', q: 'Your first goal', pre: 'Next semester, my first goal is to', post: '.', min: 3,
            bank: { 'Goals': ['speak up in every class', 'read one book in English', 'turn in all my work on time', 'use new vocabulary in my writing', 'put my phone away in class', 'ask Mr. Toby for help'] } },
          { k: 'g2', type: 'frame', q: 'Your second goal', pre: 'My second goal is to', post: '.', min: 3,
            bank: { 'Goals': ['write longer paragraphs', 'help my classmates', 'get a better grade', 'practice English at home', 'be on time every day'] } },
          { k: 'help', type: 'frame', opt: true, q: 'How can Mr. Toby help you? (optional)', pre: 'Mr. Toby can help me by', post: '.', min: 3,
            bank: { 'Ideas': ['checking on me', 'giving me more time', 'explaining again', 'giving me harder work', 'reminding me about my phone'] } }
        ] },
      { id: 'letter', label: 'Letter to me', pic: 'letter', dir: 'Write a letter to yourself. You will read it in June, at the end of the year.',
        items: [
          { k: 'letter', type: 'free', q: 'Write a letter to yourself in June. What do you hope you can do by then? (50 words or more)', min: 50, big: true,
            example: 'Dear June me, Right now it is December. My English is getting better, but speaking is still hard for me. By June, I hope I can talk with my classmates in English without being nervous. I hope I finished all my work and read at least one book. Remember to keep trying. From, December me' }
        ] },
      { id: 'done', label: 'Finish', type: 'done', pic: 'proud', dir: 'You finished your semester reflection!',
        items: [ { k: 'note', type: 'free', opt: true, private: true, q: 'Is there something Mr. Toby should know? (Only Mr. Toby sees this. You can skip it.)', min: 1 } ] }
    ]
  }
};

function words(s) { return String(s || '').trim().split(/\s+/).filter(function (w) { return /[A-Za-z0-9À-￿]/.test(w); }); }
function fullText(it, P) { var t = String(((P || {}).t || {})[it.k] || '').trim(); if (!t) return ''; return it.type === 'frame' ? (it.pre + ' ' + t.replace(/[.!?]+$/, '') + (it.post || '')) : t; }
/* what a ✓/✗ mark is checked against: the student's own typed part (for a frame, just the blank) */
function raw(it, P) { return String(((P || {}).t || {})[it.k] || '').trim(); }
function itemDone(it, P) {
  P = P || {};
  if (it.type === 'scale' || it.type === 'grow') return !!((P.r || {})[it.k]);
  if (it.type === 'pick') return ((P.p || {})[it.k] || []).length;
  if (it.type === 'frame' || it.type === 'free') return words(((P.t || {})[it.k]) || '').length >= (it.min || 1);
  return false;
}
function pts(it) { return it.type === 'pick' ? (it.need || 1) : (it.type === 'look' ? 0 : 1); }
/* score: every part answered = its points; a ✗ on a written answer (unchanged) takes that point off until it changes */
function score(kind, lv, P, marks, off) {
  var C = (kind === 'sem' ? SEM : DAY)[lv] || (kind === 'sem' ? SEM : DAY)[101], s = 0, mx = 0, parts = {};
  C.steps.forEach(function (st) {
    var a = 0, b = 0;
    st.items.forEach(function (it) {
      if (it.opt || it.type === 'look') return; var p = pts(it); b += p;
      var d = itemDone(it, P); var got = it.type === 'pick' ? Math.min(d || 0, p) : (d ? 1 : 0);
      if (got && (it.type === 'frame' || it.type === 'free') && off && marks && off(marks, it.k, raw(it, P))) got = 0;
      a += got;
    });
    parts[st.id] = [a, b]; s += a; mx += b;
  });
  return { score: s, max: mx, core: s, parts: parts };
}
/* the written answers Mr. Toby can mark (dashboard + student marks) */
function written(kind, lv, P) {
  var C = (kind === 'sem' ? SEM : DAY)[lv], out = [];
  C.steps.forEach(function (st) { st.items.forEach(function (it) { if ((it.type === 'frame' || it.type === 'free') && !it.private) { var a = fullText(it, P); if (a) out.push({ key: it.k, q: it.q, a: a, raw: raw(it, P), it: it, step: st }); } }); });
  return out;
}
/* term key: Aug–Dec = fall of that year; Jan = still fall (finals); Feb–Jul = spring */
function term(d) { d = d || new Date(); var m = d.getMonth() + 1, y = d.getFullYear(); return m >= 8 ? y + '-fall' : m === 1 ? (y - 1) + '-fall' : y + '-spring'; }
function termName(t) { var a = String(t).split('-'); return (a[1] === 'fall' ? 'Fall ' : 'Spring ') + a[0]; }
function termStart(t) { var a = String(t).split('-'); return a[1] === 'fall' ? a[0] + '-08-01' : a[0] + '-01-20'; }
/* level from period: ELD 101 = periods 1, 4, 6; ELD 103 = periods 3, 5 (2026-27) */
function levelOf(period) { return /^(3|5)$/.test(String(period || '')) ? 103 : 101; }
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

window.RF = { DAY: DAY, SEM: SEM, FACES: FACES, GROW: GROW, CAN3: CAN3, GOALS: GOALS, CLASSW: CLASSW, score: score, written: written, fullText: fullText, raw: raw, itemDone: itemDone,
  words: words, term: term, termName: termName, termStart: termStart, levelOf: levelOf, today: today, TABLE: 'eld103_donow',
  SCALES: [['focus', 'Focus'], ['behave', 'Behavior'], ['effort', 'Effort'], ['cls', 'Our class']] };
})();

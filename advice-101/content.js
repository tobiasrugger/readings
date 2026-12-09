/* readings/advice-101/content.js — T-509 (Nov 30 2026). Dear Lion for ELD 101 (stretch level).
   Letter #1 "Lonely at Lunch" from Wen, a new student from Chengdu. Words, letter, questions, the Lion's answer,
   the score rule. Shared by advice-101/index.html (student) and advice-101/dashboard.html.
   Saves to eld103_donow (no new table), unit = L.unit (one row per student per letter).
   Translations cache in song_tr slug 'lion101'. Engine = the ELD 101 Thanksgiving page (T-498/T-502/T-503).
   A new letter = a new entry in DL.LETTERS with the same shape; the page opens ?l=<key>, default = DL.LATEST. */
(function () {
  var DL = window.DL = { TABLE: 'eld103_donow', SLUG: 'lion101', LETTERS: {}, LATEST: 'wen' };

  DL.LETTERS.wen = {
    key: 'wen', unit: 'lion101-wen', week: 1, title: 'Lonely at Lunch', writer: 'Wen',
    teaser: 'A new student from China eats lunch alone every day. What should she do?',

    /* 1 · Look and think: opinion, never wrong */
    LOOK: {
      see: ['a girl', 'a lunch tray', 'a phone', 'many students', 'a drawing'],
      won: ['the girl is alone.', 'she is looking at her phone.', 'the other students are laughing.'],
      think: 'Is lunch easy or hard for a new student? Why?'
    },

    /* 2 · Words: picture, then word: definition, then translation. s = the sentence from the letter. */
    WORDS: [
      { w: 'lonely', d: 'sad because you are alone and have no friends near you', s: 'From, Lonely at Lunch', art: 'lonely' },
      { w: 'shy', d: 'scared to talk to new people', s: 'When I do not understand, I am too shy to ask a question.', art: 'shy' },
      { w: 'understand', d: 'know what the words mean', s: 'I understand a little, but the teachers talk very fast.', art: 'understand' },
      { w: 'fast', d: 'very quick; not slow', s: 'The teachers talk very fast.', art: 'fast' },
      { w: 'joke', d: 'something funny people say to make you laugh', s: 'They are nice, but I do not understand their jokes.', art: 'joke' },
      { w: 'miss', d: 'feel sad because a person is far away', s: 'I miss her very much.', art: 'miss' },
      { w: 'video call', d: 'talk on a phone or computer and see the other person’s face', s: 'We have a video call every Sunday.', art: 'videocall' },
      { w: 'draw', d: 'make a picture with a pencil or pen', s: 'I love to draw.', art: 'draw' },
      { w: 'club', d: 'a group of students who meet to do something they like', s: 'There is an art club at my school.', art: 'club' },
      { w: 'brave', d: 'you are scared, but you do the hard thing', s: 'Be brave and go to the club!', art: 'brave' }
    ],

    /* 3–5 · The letter, in three parts. Each paragraph = a list of sentences (each gets its own 🔊). */
    PARTS: [
      { id: 'p1', title: 'Part 1 · In class', art: 'classroom',
        paras: [
          ['Dear Lion,'],
          ['My name is Wen, and I am 15 years old.', 'I came to San Francisco from Chengdu, China, four months ago.', 'I live with my mother in a small apartment.'],
          ['English class is very hard for me.', 'I understand a little, but the teachers talk very fast.', 'When I do not understand, I am too shy to ask a question.', 'I just look at my paper and wait for the bell.']
        ] },
      { id: 'p2', title: 'Part 2 · At lunch and at home', art: 'home',
        paras: [
          ['Lunch is the worst part of my day.', 'Many students at my school speak Chinese, but they speak Cantonese, and I speak Mandarin.', 'They are nice, but I do not understand their jokes.', 'Most days, I eat lunch alone and look at my phone.'],
          ['After school, my mother works at a restaurant until 10:00 p.m.', 'I eat dinner alone, too.', 'In China, I lived with my grandmother.', 'She cooked for me every day, and we laughed a lot.', 'I miss her very much.', 'We have a video call every Sunday, but it is not the same.']
        ] },
      { id: 'p3', title: 'Part 3 · My question', art: 'clubdoor',
        paras: [
          ['I love to draw.', 'In China, I drew pictures of my grandmother’s kitchen and my cat.', 'There is an art club at my school after school on Tuesdays.', 'I want to go, but I am scared.'],
          ['What if nobody talks to me?', 'What if I do not understand anything?', 'Lion, what should I do?', 'Should I go to the art club now, or should I wait until my English is better?'],
          ['From,', 'Lonely at Lunch']
        ] }
    ],

    /* T-503 phrase boxes: [text|k] = chunk matching English word k (0 = first). Plain text = no clean match. */
    PHRASES: [
      { p: 'four months ago', es: '[hace|2] [cuatro|0] [meses|1]', zh: '[四|0][个月|1][前|2]', ar: '[قبل|2] [أربعة|0] [أشهر|1]', vi: '[bốn|0] [tháng|1] [trước|2]', th: '[สี่|0][เดือน|1][ที่แล้ว|2]', ne: '[चार|0] [महिना|1] [अघि|2]' },
      { p: 'too shy to ask', es: '[demasiado|0] [tímida|1] [para|2] [preguntar|3]', zh: '[太|0][害羞|1]，不敢[问|3]', ar: '[خجولة|1] [جدًا|0] [لكي|2] [أسأل|3]', vi: '[quá|0] [nhút nhát|1] nên không dám [hỏi|3]', th: '[อาย|1][เกินไป|0][ที่จะ|2][ถาม|3]', ne: '[धेरै|0] [लजालु|1] भएकाले [सोध्न|2,3] सक्दिनँ' },
      { p: 'wait for the bell', es: '[espero|0] [el|2] [timbre|3]', zh: '[等|0][铃声|3]', ar: '[أنتظر|0] [الجرس|2,3]', vi: '[chờ|0] [chuông|3] [reo|1]', th: '[รอ|0][กริ่ง|3]', ne: '[घण्टी|3] [पर्खन्छु|0]' },
      { p: 'the worst part of my day', es: '[la|0] [peor|1] [parte|2] [de|3] [mi|4] [día|5]', zh: '[我|4][一天|5][中|3][最糟糕的|1][时候|2]', ar: '[أسوأ|1] [جزء|2] [في|3] [يومي|4,5]', vi: '[lúc|2] [tệ nhất|1] [trong|3] [ngày|5] [của tôi|4]', th: '[ช่วง|2][ที่แย่ที่สุด|1][ของ|3][วัน|5][ฉัน|4]', ne: '[मेरो|4] [दिनको|3,5] [सबैभन्दा नराम्रो|1] [भाग|2]' },
      { p: 'eat lunch alone', es: '[almuerzo|0,1] [sola|2]', zh: '[一个人|2][吃|0][午饭|1]', ar: '[أتناول|0] [الغداء|1] [وحدي|2]', vi: '[ăn|0] [trưa|1] [một mình|2]', th: '[กิน|0][ข้าวเที่ยง|1][คนเดียว|2]', ne: '[एक्लै|2] [दिउँसोको खाना|1] [खान्छु|0]' },
      { p: 'after school', es: '[después de|0] [la escuela|1]', zh: '[放学|1][后|0]', ar: '[بعد|0] [المدرسة|1]', vi: '[sau|0] [giờ học|1]', th: '[หลัง|0][เลิกเรียน|1]', ne: '[विद्यालय|1] [पछि|0]' },
      { p: 'until 10:00 p.m.', es: '[hasta|0] [las 10:00|1] [de la noche|2]', zh: '[到|0][晚上|2][十点|1]', ar: '[حتى|0] [الساعة 10:00|1] [مساءً|2]', vi: '[đến|0] [10 giờ|1] [tối|2]', th: '[จนถึง|0][สี่ทุ่ม|1,2]', ne: '[राति|2] [१० बजे|1] [सम्म|0]' },
      { p: 'it is not the same', es: '[no|2] [es|1] [lo|3] [mismo|4]', zh: '[不|2][一样|3,4]', ar: '[ليس|1,2] [الأمر|0] [نفسه|3,4]', vi: '[không|2] [giống nhau|3,4]', th: '[ไม่|2][เหมือนกัน|3,4]', ne: '[उस्तै|3,4] [होइन|1,2]' },
      { p: 'every Sunday', es: '[todos los|0] [domingos|1]', zh: '[每个|0][星期天|1]', ar: '[كل|0] [يوم أحد|1]', vi: '[mỗi|0] [Chủ nhật|1]', th: '[ทุก|0][วันอาทิตย์|1]', ne: '[हरेक|0] [आइतबार|1]' },
      { p: 'What if', es: '[¿Y si|0,1]', zh: '[万一|0,1]', ar: '[ماذا|0] [لو|1]', vi: '[Lỡ như|0,1]', th: '[ถ้า|1]', ne: '[यदि|1]' },
      { p: 'what should I do?', es: '[¿qué|0] [debo|1,2] [hacer|3]?', zh: '[我|2][应该|1][怎么|0][做|3]？', ar: '[ماذا|0] [يجب أن|1] [أفعل|2,3]؟', vi: '[tôi|2] [nên|1] [làm|3] [gì|0]?', th: '[ฉัน|2][ควร|1][ทำ|3][อย่างไร|0]', ne: '[मैले|2] [के|0] [गर्नु|3] [पर्छ|1]?' },
      { p: 'wait until my English is better', es: '[esperar|0] [hasta que|1] [mi|2] [inglés|3] [sea|4] [mejor|5]', zh: '[等到|0,1][我的|2][英语|3][更好|5]', ar: '[أنتظر|0] [حتى|1] [تصبح|4] [لغتي الإنجليزية|2,3] [أفضل|5]', vi: '[chờ|0] [đến khi|1] [tiếng Anh|3] [của tôi|2] [giỏi hơn|5]', th: '[รอ|0][จนกว่า|1][ภาษาอังกฤษ|3][ของฉัน|2][จะ|4][ดีขึ้น|5]', ne: '[मेरो|2] [अंग्रेजी|3] [राम्रो|5] [नहुन्जेल|1] [पर्खनु|0]' },
      /* the Lion's answer */
      { p: 'you are not alone', es: '[no|2] [estás|1] [sola|3]', zh: '[你|0][不是|1,2][一个人|3]', ar: '[لستِ|1,2] [وحدكِ|3]', vi: '[bạn|0] [không|2] [một mình|3]', th: '[คุณ|0][ไม่ได้|2][อยู่คนเดียว|3]', ne: '[तिमी|0] [एक्लो|3] [छैनौ|1,2]' },
      { p: 'say hello', es: '[decir|0] [hola|1]', zh: '[打|0][招呼|1]', ar: '[تقولي|0] [مرحبًا|1]', vi: '[chào|0,1]', th: '[ทัก|0][ทาย|1]', ne: '[नमस्ते|1] [भन्नु|0]' },
      { p: 'One is enough!', es: '[¡Uno|0] [es|1] [suficiente|2]!', zh: '[一个|0][就|1][够了|2]！', ar: '[واحد|0] [يكفي|1,2]!', vi: '[Một|0] [là|1] [đủ|2]!', th: '[คนเดียว|0][ก็|1][พอ|2]!', ne: '[एउटा|0] [भए|1] [पुग्छ|2]!' },
      { p: 'Can you please repeat that?', es: '[¿Puede|0,1] [por favor|2] [repetir|3] [eso|4]?', zh: '[请|2][你|1][再说|3][一遍|4]，[好吗|0]？', ar: '[هل يمكنك|0,1] [من فضلك|2] [أن تكرر|3] [ذلك|4]؟', vi: '[Bạn có thể|0,1] [vui lòng|2] [nhắc lại|3] [điều đó|4] [không|0]?', th: '[ช่วย|0][พูด|3][อีกครั้ง|3,4][ได้ไหม|0][คะ|2]', ne: '[कृपया|2] [त्यो|4] [दोहोर्याउन|3] [सक्नुहुन्छ|0,1]?' }
    ],

    /* Check questions after each part. o[0] = the right answer (options are shuffled per student). h = two hints. */
    MC: {
      p1: [
        { q: 'Where is Wen from?', o: ['Chengdu, China', 'Guatemala City, Guatemala', 'San Francisco'], h: ['Look at paragraph 2.', 'I came to San Francisco from ___, China.'] },
        { q: 'When did Wen come to San Francisco?', o: ['four months ago', 'four years ago', 'last week'], h: ['Find the word ago.', 'I came to San Francisco … four ___ ago.'] },
        { q: 'What does Wen do when she does not understand?', o: ['She looks at her paper and waits.', 'She asks the teacher a question.', 'She asks a friend for help.'], h: ['She is too shy to ask.', 'I just look at my ___ and wait for the bell.'] }
      ],
      p2: [
        { q: 'Why does Wen not understand the jokes at lunch?', o: ['They speak Cantonese, and she speaks Mandarin.', 'They speak English very fast.', 'They are not nice to her.'], h: ['Find the word Cantonese.', 'They speak Cantonese, and I speak ___.'] },
        { q: 'Where is Wen’s mother after school?', o: ['at work in a restaurant', 'at home with Wen', 'in China'], h: ['Find the words after school.', 'My mother works at a ___ until 10:00 p.m.'] },
        { q: 'Who does Wen miss?', o: ['her grandmother', 'her mother', 'her teacher'], h: ['Find the word miss.', 'In China, I lived with my ___.'] }
      ],
      p3: [
        { q: 'What does Wen love to do?', o: ['draw', 'sing', 'play soccer'], h: ['Look at the first sentence of Part 3.', 'I love to ___.'] },
        { q: 'When is the art club?', o: ['after school on Tuesdays', 'at lunch on Mondays', 'on Sunday morning'], h: ['Find the word club.', 'There is an art club … after school on ___.'] },
        { q: 'Why is Wen scared to go to the club?', o: ['She thinks nobody will talk to her.', 'She does not like art.', 'The club is very far away.'], h: ['Look at the paragraph with What if.', 'What if nobody ___ to me?'] }
      ],
      /* should / shouldn't (screen 7) */
      g: [
        { q: 'Wen ___ go to the art club.', o: ['should', 'should to', 'shoulds'], h: ['After should, use the verb. No “to”.', 'should + go'] },
        { q: 'You should ___ hello to one student.', o: ['say', 'to say', 'saying'], h: ['After should, use the plain verb.', 'should + say'] },
        { q: 'Wen ___ eat lunch alone every day. It makes her sad.', o: ['shouldn’t', 'should', 'should not to'], h: ['It makes her sad. Is it a good idea?', 'Not a good idea = shouldn’t + verb'] },
        { q: 'You ___ wait until your English is perfect. That is too long!', o: ['shouldn’t', 'should', 'shoulds'], h: ['“That is too long!” Is waiting a good idea?', 'Not a good idea = shouldn’t'] },
        { q: 'Wen is shy, but she ___ ask a classmate for help. It is OK!', o: ['should', 'shouldn’t', 'should to'], h: ['“It is OK!” Is asking a good idea?', 'A good idea = should + verb'] },
        { q: '___ I go to the art club?', o: ['Should', 'Do should', 'Am should'], h: ['In a question, should comes first.', '___ + I + go?'] }
      ],
      /* the Lion's answer (screen 9) */
      lion: [
        { q: 'What does the Lion say about the art club?', o: ['Wen should go this Tuesday.', 'Wen should wait one year.', 'Wen should not go.'], h: ['Look at paragraph 2.', 'You should go to the art club this ___.'] },
        { q: 'What can Wen say when the teacher talks too fast?', o: ['“Can you please repeat that?”', '“Be quiet, please.”', '“I am hungry.”'], h: ['Look at the last part of the Lion’s answer.', 'It is a very strong sentence: “Can you please ___ that?”'] }
      ]
    },

    /* 6 · Sort the problems: tap a card, then tap its place. */
    SORT_PLACES: [{ k: 'class', t: 'In class', art: 'sortClass' }, { k: 'lunch', t: 'At lunch', art: 'sortLunch' }, { k: 'home', t: 'At home', art: 'sortHome' }],
    SORT: [
      { t: 'The teachers talk very fast.', k: 'class' },
      { t: 'She is too shy to ask a question.', k: 'class' },
      { t: 'She does not understand the jokes.', k: 'lunch' },
      { t: 'She eats alone and looks at her phone.', k: 'lunch' },
      { t: 'She eats dinner alone.', k: 'home' },
      { t: 'She misses her grandmother.', k: 'home' }
    ],

    /* Written answers (Mr. Toby’s ✓/✗ via marks.js, keys = k). Harder than the usual ELD 101 bar: 6+ words. */
    BIG: { k: 'big', q: 'What is Wen’s biggest problem? Why do you think so?', st: 'I think Wen’s biggest problem is ___ because ___.', need: function (s) { return /\bbecause\b/i.test(s); }, hint: 'Use the word because.' },
    QS: [
      { k: 'a1', q: 'Should Wen go to the art club now, or should she wait? Why?', st: 'I think Wen should ___ because ___.', need: function (s) { return /\bshould\b/i.test(s) && /\bbecause\b/i.test(s); }, hint: 'Use should and because.' },
      { k: 'a2', q: 'Give Wen one idea for lunch.', st: 'At lunch, you could ___.', need: function (s) { return /\b(could|should|can)\b/i.test(s); }, hint: 'Use could or should.' },
      { k: 'a3', q: 'Give Wen one idea for when she misses her grandmother.', st: 'When you miss your grandmother, you could ___.', need: function (s) { return /\b(could|should|can)\b/i.test(s); }, hint: 'Use could or should.' },
      { k: 'a4', q: 'What should Wen NOT do? Why?', st: 'You shouldn’t ___ because ___.', need: function (s) { return /\b(shouldn[’']?t|should not)\b/i.test(s); }, hint: 'Use shouldn’t.' },
      { k: 'a5', q: 'Is something in Wen’s letter true for you, too? Tell the Lion.', st: 'Like Wen, I ___. Not like Wen, I ___.', need: null }
    ],
    BANK: [
      { t: 'Ideas', w: ['say hello', 'sit with', 'ask for help', 'bring your drawings', 'draw together', 'practice English', 'be brave', 'use a translator', 'cook her food', 'write her a letter'] },
      { t: 'Not good ideas', w: ['give up', 'stay home', 'wait one year', 'eat alone every day', 'look at your phone all day'] },
      { t: 'Joining words', w: ['because', 'so', 'but', 'and', 'first', 'then'] }
    ],

    /* 9 · The Lion's answer */
    LION: { title: 'The Lion’s answer', art: 'lion',
      paras: [
        ['Dear Lonely at Lunch,'],
        ['First, you are not alone.', 'Many new students feel this way, and your English is growing every day.', 'You should go to the art club this Tuesday.', 'Art does not need a lot of English.', 'Bring your drawings, and people will understand them.'],
        ['At lunch, you could say hello to one student.', 'One is enough!', 'Then say hello again the next day.'],
        ['When you miss your grandmother, you could draw her kitchen and show her on Sunday.', 'Ask her to teach you a recipe on the video call.', 'And in class, when the teacher talks too fast, you can say, “Can you please repeat that?”', 'It is a very strong sentence.'],
        ['Write again soon!', 'The Lion']
      ] },
    SAME: { q: 'Is your advice the same as the Lion’s advice?', o: ['the same', 'a little the same', 'different'], think: 'Which idea is better for Wen: your idea or the Lion’s idea? Why?' },

    /* 10 · Connect: a song and a piece of art (standing rule, Nov 30 2026).
       T-573 (Dec 9 2026): was open-ended ("find a song / find a painting"); students who did not know any songs or
       paintings could not finish. Now: pick the ONE that feels lonely or sad, like Wen. o[0] = the right answer
       (shuffled per student). Old open-ended answers (title/why) still count for students who already did them. */
    CONNECT: {
      /* T-573b: real paintings, all public domain (painters died 100+ years ago), images from Wikimedia Commons by
         exact file name (Special:FilePath). by + yr show before the answer; t (the real title) shows after, since a
         title like "Sorrowing Old Man" would give it away. art = drawing used if the image does not load. */
      art: { q: 'Look at the four paintings. Which one looks lonely or sad, like Wen at lunch?',
        o: [ { t: 'Sorrowing Old Man', by: 'Vincent van Gogh', yr: 1890, file: 'Van_Gogh_-_Trauernder_alter_Mann.jpeg', art: 'pLonely' },
             { t: 'Luncheon of the Boating Party', by: 'Pierre-Auguste Renoir', yr: 1881, file: 'Pierre-Auguste_Renoir_-_Luncheon_of_the_Boating_Party_-_Google_Art_Project.jpg', art: 'pFriends' },
             { t: 'The Harvesters', by: 'Pieter Bruegel the Elder', yr: 1565, file: 'Pieter_Bruegel_the_Elder-_The_Harvesters_-_Google_Art_Project.jpg', art: 'pDance' },
             { t: 'Woman with a Parasol', by: 'Claude Monet', yr: 1875, file: 'Claude_Monet_-_Woman_with_a_Parasol_-_Madame_Monet_and_Her_Son_-_Google_Art_Project.jpg', art: 'pFlowers' } ],
        h: ['Look for a person who is alone.', 'Wen eats lunch alone. Find one person who looks very sad.'],
        shown: 'Look at the man alone with his head in his hands. Tap it.',
        yes: 'Yes! The man is alone. He holds his head in his hands. He looks very sad and lonely, like Wen at lunch.' },
      song: { q: 'Listen to the four songs. Which one sounds sad or lonely?',
        o: [ { t: 'Adagio for Strings', by: 'Samuel Barber', url: 'https://www.youtube.com/results?search_query=Samuel+Barber+Adagio+for+Strings' },
             { t: 'Happy', by: 'Pharrell Williams', url: 'https://www.youtube.com/results?search_query=Pharrell+Williams+Happy+official' },
             { t: 'Spring (The Four Seasons)', by: 'Antonio Vivaldi', url: 'https://www.youtube.com/results?search_query=Vivaldi+Four+Seasons+Spring' },
             { t: 'Can\u2019t Stop the Feeling!', by: 'Justin Timberlake', url: 'https://www.youtube.com/results?search_query=Justin+Timberlake+Can%27t+Stop+the+Feeling+official' } ],
        h: ['Listen to the start of each song. Is it fast and happy, or slow and quiet?', 'Sad music is often slow and quiet. Listen for slow violins.'],
        shown: 'Listen to the slow, quiet music. Tap it.',
        yes: 'Yes! This music is slow and quiet. It sounds sad and lonely, like Wen.' }
    },

    /* T-549 (Dec 7 2026): names are never translated ("Wen" came back as "cyst"), and words with two meanings get a
       hand-checked translation in the sense the letter uses ("hard" came back as 硬, hard like a rock).
       Keys are lowercase. Codes: es, zh (Mandarin), yue (Cantonese), ar, vi, th, ne. Other languages go to the
       translator WITH the sentence they sit in, so the sentence picks the meaning. */
    NAMES: ['Wen'],
    FIX: {
      hard:       { es: 'difícil', zh: '难', yue: '難', ar: 'صعب', vi: 'khó', th: 'ยาก', ne: 'गाह्रो' },
      fast:       { es: 'rápido', zh: '快', yue: '快', ar: 'بسرعة', vi: 'nhanh', th: 'เร็ว', ne: 'छिटो' },
      miss:       { es: 'extrañar', zh: '想念', yue: '掛住', ar: 'يشتاق إلى', vi: 'nhớ', th: 'คิดถึง', ne: 'सम्झनु' },
      draw:       { es: 'dibujar', zh: '画画', yue: '畫畫', ar: 'يرسم', vi: 'vẽ', th: 'วาดรูป', ne: 'चित्र कोर्नु' },
      drew:       { es: 'dibujé', zh: '画了', yue: '畫咗', ar: 'رسمتُ', vi: 'đã vẽ', th: 'วาด', ne: 'कोरेँ' },
      drawings:   { es: 'dibujos', zh: '画', yue: '畫', ar: 'رسوماتك', vi: 'tranh vẽ', th: 'ภาพวาด', ne: 'चित्रहरू' },
      club:       { es: 'club', zh: '社团', yue: '學會', ar: 'نادٍ', vi: 'câu lạc bộ', th: 'ชมรม', ne: 'क्लब' },
      bell:       { es: 'el timbre', zh: '铃声', yue: '鐘聲', ar: 'الجرس', vi: 'tiếng chuông', th: 'กริ่ง', ne: 'घण्टी' },
      paper:      { es: 'la hoja', zh: '纸', yue: '紙', ar: 'الورقة', vi: 'tờ giấy', th: 'กระดาษ', ne: 'कागज' },
      'class':    { es: 'clase', zh: '课', yue: '堂', ar: 'حصة', vi: 'lớp học', th: 'คาบเรียน', ne: 'कक्षा' },
      mandarin:   { es: 'mandarín (idioma chino)', zh: '普通话', yue: '普通話', ar: 'الصينية الماندرينية', vi: 'tiếng Quan Thoại', th: 'ภาษาจีนกลาง', ne: 'मन्डारिन (चिनियाँ भाषा)' },
      cantonese:  { es: 'cantonés (idioma)', zh: '粤语', yue: '廣東話', ar: 'الكانتونية', vi: 'tiếng Quảng Đông', th: 'ภาษากวางตุ้ง', ne: 'क्यान्टोनिज (भाषा)' },
      chengdu:    { es: 'Chengdu', zh: '成都', yue: '成都', ar: 'تشنغدو', vi: 'Thành Đô', th: 'เฉิงตู', ne: 'छेङ्दु' },
      nice:       { es: 'amables', zh: '友好', yue: '好人', ar: 'لطفاء', vi: 'tốt bụng', th: 'ใจดี', ne: 'असल' },
      strong:     { es: 'poderosa', zh: '有力', yue: '有力', ar: 'قوية', vi: 'mạnh mẽ', th: 'ทรงพลัง', ne: 'प्रभावशाली' },
      growing:    { es: 'mejorando', zh: '在进步', yue: '進步緊', ar: 'تتحسّن', vi: 'đang tiến bộ', th: 'กำลังพัฒนา', ne: 'सुध्रिँदैछ' },
      show:       { es: 'mostrar', zh: '给…看', yue: '俾…睇', ar: 'تُري', vi: 'cho xem', th: 'ให้ดู', ne: 'देखाउनु' },
      lonely:     { es: 'solo/a y triste', zh: '孤单', yue: '孤單', ar: 'وحيد', vi: 'cô đơn', th: 'เหงา', ne: 'एक्लो' },
      alone:      { es: 'solo/a', zh: '一个人', yue: '一個人', ar: 'وحدي', vi: 'một mình', th: 'คนเดียว', ne: 'एक्लै' },
      joke:       { es: 'chiste', zh: '笑话', yue: '笑話', ar: 'نكتة', vi: 'chuyện cười', th: 'มุกตลก', ne: 'ठट्टा' },
      jokes:      { es: 'chistes', zh: '笑话', yue: '笑話', ar: 'النكات', vi: 'chuyện cười', th: 'มุกตลก', ne: 'ठट्टा' },
      shy:        { es: 'tímida', zh: '害羞', yue: '怕醜', ar: 'خجولة', vi: 'nhút nhát', th: 'ขี้อาย', ne: 'लजालु' },
      brave:      { es: 'valiente', zh: '勇敢', yue: '勇敢', ar: 'شجاع', vi: 'dũng cảm', th: 'กล้าหาญ', ne: 'साहसी' },
      understand: { es: 'entender', zh: '明白', yue: '明白', ar: 'أفهم', vi: 'hiểu', th: 'เข้าใจ', ne: 'बुझ्नु' },
      call:       { es: 'llamada', zh: '通话', yue: '通話', ar: 'مكالمة', vi: 'cuộc gọi', th: 'การโทร', ne: 'कल' },
      'video call':{ es: 'videollamada', zh: '视频通话', yue: '視像通話', ar: 'مكالمة فيديو', vi: 'cuộc gọi video', th: 'วิดีโอคอล', ne: 'भिडियो कल' },
      worst:      { es: 'peor', zh: '最糟糕', yue: '最差', ar: 'الأسوأ', vi: 'tệ nhất', th: 'แย่ที่สุด', ne: 'सबैभन्दा नराम्रो' },
      tray:       { es: 'bandeja', zh: '餐盘', yue: '餐盤', ar: 'صينية', vi: 'khay', th: 'ถาด', ne: 'थाल' },
      'lunch tray':{ es: 'bandeja del almuerzo', zh: '午餐餐盘', yue: '午餐餐盤', ar: 'صينية الغداء', vi: 'khay ăn trưa', th: 'ถาดอาหารกลางวัน', ne: 'खानाको थाल' }
    },

    DIR: {
      l1: 'Look at the picture. Finish the two sentences. Any answer is OK!',
      w1: 'Read the word and its meaning. Tap 🔊 and listen. Then tap the right picture.',
      r1: 'Read the letter. Tap 🔊 to listen. Tap a word to see it in your language.',
      r2: 'Answer the questions. Look back at the letter.',
      s1: 'Where does each problem happen? Tap a problem. Then tap the place.',
      s2: 'Answer in a complete sentence. Write at least 6 words.',
      g1: 'Read the rule. Then choose the right words.',
      b1: 'Now you are the Lion! Write your advice to Wen. Write at least 6 words for each answer.',
      b2: 'Need words? Look at the word box. Tap a word to see it in your language.',
      n1: 'Read the Lion’s answer. Then answer the questions.',
      c1: 'Connect the letter to music and art. Which one feels lonely or sad, like Wen? Tap it.',
      c2: 'Read advice from your class. Which idea do you like?',
      d1: 'You finished this letter. Look for a new letter next week!'
    }
  };

  /* ---------------- shared helpers + the score rule ---------------- */
  function words(s) { return String(s || '').trim().split(/\s+/).filter(function (w) { return /[a-z0-9À-￿]/i.test(w); }); }
  DL.words = words;
  DL.MINW = 6;
  DL.qOk = function (q, s) { s = String(s || '').trim(); if (s.indexOf('___') >= 0) return false; return words(s).length >= DL.MINW && (!q.need || q.need(s)); };
  DL.cPick = function (x) { return !!(x && x.pk && x.pk.done); };
  DL.cOk = function (x) { return !!(x && String(x.title || '').trim() && words(x.why).length >= 5 && String(x.why).indexOf('___') < 0); };
  DL.mcIds = function (L) { var out = []; ['p1', 'p2', 'p3', 'g', 'lion'].forEach(function (p) { L.MC[p].forEach(function (_, i) { out.push(p + '.' + i); }); }); return out; };
  DL.max = function (L) { return 2 + L.WORDS.length + DL.mcIds(L).length + L.SORT.length + 1 + L.QS.length + 1 + 2; };
  /* fair score: solved on any try = 1 point; written answers count unless Mr. Toby marked ✗ and it is unchanged */
  DL.score = function (L, p, marks, off) {
    p = p || {}; marks = marks || {}; off = off || function () { return false; };
    var R = p.R || {}, Lk = p.look || {}, look = (Lk.see ? 1 : 0) + (Lk.won ? 1 : 0), w = 0, m = 0, s = 0, b = 0, c = 0;
    for (var i = 0; i < L.WORDS.length; i++) if (R.w && R.w[i] && R.w[i].done) w++;
    DL.mcIds(L).forEach(function (id) { if (R.m && R.m[id] && R.m[id].done) m++; });
    L.SORT.forEach(function (_, j) { if (p.sort && p.sort[j] && p.sort[j].done) s++; });
    [L.BIG].concat(L.QS).forEach(function (q) { var a = (p.qa || {})[q.k]; if (DL.qOk(q, a) && !off(marks, q.k, a)) b++; });
    var same = p.same ? 1 : 0;
    ['song', 'art'].forEach(function (k) { var x = (p.cn || {})[k]; if (DL.cPick(x) || (DL.cOk(x) && !off(marks, 'cn_' + k, (x || {}).why))) c++; });
    var core = look + w + m + s + b + same + c;
    return { look: look, w: w, m: m, s: s, b: b, same: same, c: c, core: core, max: DL.max(L), score: Math.min(DL.max(L), core) };
  };

  /* every line a student can see, for 🌐 Pre-translate */
  DL.lines = function (L) {
    var out = [];
    function add(x) { x = String(x || '').trim(); if (x && out.indexOf(x) < 0) out.push(x); }
    add(L.title); add(L.teaser);
    L.WORDS.forEach(function (w) { add(w.w); add(w.d); add(w.s); });
    L.PHRASES.forEach(function (x) { add(x.p); });
    L.PARTS.concat([L.LION]).forEach(function (P) { add(P.title); P.paras.forEach(function (pp) { pp.forEach(add); }); });
    Object.keys(L.MC).forEach(function (k) { L.MC[k].forEach(function (x) { add(x.q); x.o.forEach(add); x.h.forEach(add); }); });
    L.SORT.forEach(function (x) { add(x.t); }); L.SORT_PLACES.forEach(function (x) { add(x.t); });
    [L.BIG].concat(L.QS).forEach(function (q) { add(q.q); add(q.st); if (q.hint) add(q.hint); });
    L.BANK.forEach(function (g) { add(g.t); g.w.forEach(add); });
    add(L.SAME.q); L.SAME.o.forEach(add); add(L.SAME.think);
    ['art', 'song'].forEach(function (k) { var C = L.CONNECT[k]; add(C.q); C.o.forEach(function (o) { add(o.t); }); C.h.forEach(add); add(C.shown); add(C.yes); });
    L.LOOK.see.forEach(add); L.LOOK.won.forEach(add); add(L.LOOK.think);
    Object.keys(L.DIR).forEach(function (k) { add(L.DIR[k]); });
    return out;
  };
})();

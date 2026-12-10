/* Word lists for /readings/say/ (and for the Words tab inside /describe/).
   One list per set. Each deck: k (id), name, e (emoji), items. An item is a word or phrase.
   Link to a set from any activity: /readings/say/?set=NAME   */
window.SAY_SETS={
  describe:{ title:'Describe a Classmate', back:'/readings/describe/', decks:[
  {k:'hair', name:'Hair', e:'💇', items:['hair','blond hair','brown hair','black hair','red hair','gray hair','orange hair','short hair','medium hair','long hair','straight hair','wavy hair','curly hair']},
  {k:'eyes', name:'Eyes', e:'👀', items:['eyes','blue eyes','brown eyes','black eyes','green eyes','glasses']},
  {k:'body', name:'Tall, short…', e:'🧍', items:['tall','short','tall or short','young','old','young or old','athletic','artistic','friendly','shy','a student']},
  {k:'traits', name:'Traits', e:'🙂', items:['loud','quiet','musical','dramatic','hardworking','lazy','nice','cruel','generous','selfish','playful','serious','peaceful','aggressive','proud','humble']},
  {k:'verbs', name:'Reasons', e:'💬', items:['because','shares','does not share','food','does','does not do','homework','talks','does not talk','to new people','plays','soccer','soccer every day','draws','pictures','the guitar','fights','does not fight','with people','helps','friends','shouts','does not shout','in class']},
  {k:'compare', name:'Same / different', e:'⚖️', items:['both','same','different','is like','but','and','the dog','the cat','cute','white','black and white','four legs','an animal','first','then','next','also','finally']},
  {k:'heroes', name:'Comet & Mischief', e:'🦸', items:['a red cape','a purple hat','a mask','orange hair','serious','playful']},
  {k:'questions', name:'Questions', e:'❓', items:['Do you have','Are you','Do you have blue eyes?','Are you tall or short?','Are you friendly or shy?']}
] },
  pronouns:{ title:'Pronouns', back:'', decks:[
    {k:'pron', name:'Pronouns', e:'🧑', items:['I','you','he','she','it','we','they']},
    {k:'hard', name:'Sounds alike', e:'👂', items:['he','she','see','they','there','day','we','be']},
    {k:'sent', name:'Sentences', e:'💬', items:['I am a student.','You are a student.','He is a boy.','She is a girl.','It is a book.','We are students.','They are friends.']}
  ] },
  indigenous:{ title:'Indigenous Peoples\u2019 Day', back:'/readings/indigenous/', decks:[
    {k:'holiday', name:'The holiday', e:'📅', items:['holiday','no school','celebrate','Columbus Day','Indigenous Peoples\u2019 Day','Christopher Columbus']},
    {k:'history', name:'Hard history', e:'🌎', items:['indigenous','indigenous people','Native Americans','North America','Europe','disease','diseases','killed','weapon','weapons','genocide','angry']},
    {k:'rigoberta', name:'Rigoberta Menchú', e:'✊', items:['Rigoberta Menchú','Guatemala','equality','fair treatment','rights','protest','protested','protesters','army','wrote a book','problems','forced','Nobel Peace Prize']},
    {k:'sent', name:'Sentences', e:'💬', items:['Monday is a holiday.','There is no school.','Indigenous people lived here first.','The diseases killed millions of people.','Some people are angry.','She fights for equality.','The army tried to kill her.','She won the Nobel Peace Prize.']}
  ] },
  firstpeoples:{ title:'Indigenous Peoples\u2019 Day (101)', back:'/readings/indigenous101/', decks:[
    {k:'people', name:'People', e:'🌎', items:['first peoples','indigenous people','the Ohlone','Europeans','Columbus']},
    {k:'past', name:'Past tense', e:'⏮️', items:['lived','came','died','killed','took','They lived here first.','Columbus came in 1492.','Many people died.']},
    {k:'feel', name:'Feelings', e:'😊', items:['happy','sad','angry','It\u2019s complicated.']},
    {k:'today', name:'Today', e:'📅', items:['holiday','celebrate','remember','respect','We respect all people.','Indigenous Peoples\u2019 Day']}
    ] },
  'people-at-school':{ title:'People at School', back:'/readings/launch-plus/u1-l1/', decks:[
    {k:'jobs', name:'Jobs', e:'🏫', items:['custodian','security guard','secretary','nurse','substitute teacher','coach','dean']},
    {k:'does', name:'What they do', e:'🛠️', items:['cleans the building','fixes small things','keeps the school safe','checks the doors','works in the office','answers the phone','keeps records','helps students who are sick or hurt','teaches a class','when the regular teacher is absent','trains a sports team','handles behavior','student discipline']},
    {k:'sent', name:'Sentences', e:'💬', items:['A custodian cleans the building and fixes small things.','A security guard keeps the school safe and checks the doors.','A secretary works in the office, answers the phone, and keeps records.','A nurse helps students who are sick or hurt.','A substitute teacher teaches a class when the regular teacher is absent.','A coach trains a sports team.','A dean handles behavior and student discipline.']}
    ] },
  landlady:{ title:'The Landlady (Writing Ladder)', back:'/readings/write/landlady/', decks:[
    {k:'words', name:'Words', e:'🏠', items:['lodgings','splendid','peculiar','dithering','compelling','identical','neglect','congenial','generous','preserved','threshold','earnestly']},
    {k:'names', name:'Names & places', e:'🗺️', items:['Billy Weaver','Bath','the landlady','the guest book','bed and breakfast','the parrot','the dachshund']},
    {k:'sent', name:'Sentences', e:'💬', items:['Billy was looking for a cheap place to stay.','The landlady seemed kind but a little strange.','Both names in the book sounded familiar.','The animals in the room never moved.','He crossed the threshold, and the door closed behind him.']}
  ] },
  telltale:{ title:'The Tell-Tale Heart (Writing Ladder)', back:'/readings/write/telltale/', decks:[
    {k:'words', name:'Words', e:'👁️', items:['acute','vexed','vulture','cunningly','profound','stifled','crevice','hideous','audacity','derision','hypocritical','dissemble']},
    {k:'names', name:'People & things', e:'🔦', items:['the narrator','the old man','the Evil Eye','the lantern','the officers','the planks','the heart']},
    {k:'sent', name:'Sentences', e:'💬', items:['The narrator opened the door very slowly.','Only one thin ray fell on the eye.','Three officers knocked at four o\u2019clock.','The sound grew louder and louder.','His own heart gave him away.']}
  ] },
  monkeyspaw:{ title:'The Monkey\u2019s Paw (Writing Ladder)', back:'/readings/write/monkeyspaw/', decks:[
    {k:'words', name:'Words', e:'\ud83e\uddff', items:['fakir','talisman','credulity','grimace','condoling','amiably','apathy','resigned','compensation','oppressive','frantically','furtively']},
    {k:'names', name:'People & things', e:'\ud83c\udfe0', items:['Mr. White','Mrs. White','Herbert','Sergeant-Major Morris','the monkey\u2019s paw','Maw and Meggins','Laburnum Villa']},
    {k:'sent', name:'Sentences', e:'\ud83d\udcac', items:['The soldier threw the paw on the fire.','Mr. White wished for two hundred pounds.','The paw twisted in his hand like a snake.','A stranger came to the gate the next morning.','When the door opened, the road was empty.']}
  ] },
  introductions:{ title:'Introductions', back:'/readings/launch-plus/u1-l2/', decks:[
    {k:'words', name:'Words', e:'🪪', items:['name','introduce','meet','language','hello','goodbye','thank you']},
    {k:'phrases', name:'Phrases', e:'💬', items:['Nice to meet you.','What is your name?','My name is Ana.','Where are you from?','I am from Guatemala.','Excuse me.','You\u2019re welcome.','See you tomorrow.']},
    {k:'sent', name:'Sentences', e:'📝', items:['I speak Spanish at home.','English is a new language for me.','The teacher says hello.','Let me introduce my friend.','We meet new friends every day.','Thank you for your help.','We say goodbye at the bus stop.']}
    ] },
  'people-at-school-2':{ title:'People at School · Extras', back:'/readings/launch-plus/u1-l1x/', decks:[
    {k:'who', name:'He / She / They', e:'🧑', items:['He is a custodian.','She is a nurse.','They are nurses.','He is a coach.','She is the secretary.','They are teachers.','It is a big school.']},
    {k:'where', name:'Where?', e:'📍', items:['She is in the Main Office.','She is in the nurse\u2019s office.','She is in the library.','He is in the gym.','She is in the cafeteria.','He is in the hallway.','She is in the Counseling Office.','He is in the classroom.']},
    {k:'names', name:'Names', e:'🏫', items:['Ms. Brown','Ms. Shah','Dr. Bloemsma','Ms. Avar','Ms. Bettie','Galileo','San Francisco']}
    ] },
  'from-a-to-z':{ title:'From A to Z', back:'/readings/launch-plus/u1-l3/', decks:[
    {k:'words', name:'Words', e:'🔤', items:['letter','alphabet','uppercase','lowercase','spell','vowel','consonant']},
    {k:'spell', name:'Spell it', e:'✏️', items:['C-H-R-I-S','M-A-R-I-A','O-M-A-R','A-N-D-I','T-H-A-N']},
    {k:'sent', name:'Sentences', e:'💬', items:['How do you spell your name?','I spell my name C-H-R-I-S.','The C is uppercase.','Could you please repeat that?','My name begins with the letter M.','The alphabet has 26 letters.']}
  ] } ,
  'zero-to-one-hundred':{ title:'0 to 100', back:'/readings/launch-plus/u1-l4/', decks:[
    {k:'small', name:'0 to 20', e:'🔢', items:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty']},
    {k:'tens', name:'The tens', e:'🔟', items:['twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','one hundred']},
    {k:'pairs', name:'Tricky pairs', e:'👂', items:['thirteen','thirty','fourteen','forty','fifteen','fifty','sixteen','sixty','seventeen','seventy','eighteen','eighty','nineteen','ninety']},
    {k:'hyphen', name:'With a hyphen', e:'➖', items:['twenty-five','thirty-two','forty-four','fifty-one','sixty-seven','seventy-three','eighty-eight','ninety-nine']},
    {k:'sent', name:'Sentences', e:'💬', items:['How many students do you see?','I see fifteen students.','How many desks do you see?','There are twenty-five desks.','Eighty-eight is the largest number.','Seventy is the smallest number.','Thirty-two has a hyphen.','I am fifteen years old.']}
  ] }
  ,
  'about-me':{ title:'About Me', back:'/readings/launch-plus/u1-l5/', decks:[
    {k:'words', name:'Words', e:'\ud83e\uddd1', items:['country','language','years','share','bilingual','pronoun','partner','age']},
    {k:'ask', name:'Ask me', e:'\u2753', items:['How old are you?','Where are you from?','What languages do you speak?','Could you tell me about yourself?','What is your partner\u2019s name?']},
    {k:'me', name:'About me', e:'\ud83d\udcac', items:['I am sixteen years old.','I am from Vietnam.','I speak Vietnamese and English.','I go to Galileo Academy.','I am bilingual.']},
    {k:'partner', name:'About my partner', e:'\ud83d\udc65', items:['This is my partner.','She is from Yemen.','He speaks Spanish and English.','They are sixteen years old.','We are bilingual.']},
    {k:'pron', name:'Pronouns', e:'\ud83d\udc46', items:['I','you','he','she','it','we','they']}
  ] },
  /* T-460: Launch Plus Lesson 6 · School Supplies (book Lesson 7) */
  'school-supplies':{ title:'School Supplies', back:'/readings/launch-plus/u1-l6/', decks:[
    {k:'words', name:'Words', e:'\ud83c\udf92', items:['backpack','book','calculator','computer','folder','notebook','pen','pencil']},
    {k:'plural', name:'One or more', e:'\u270f\ufe0f', items:['one pencil, two pencils','one notebook, two notebooks','one class, two classes','one box, two boxes','one dictionary, two dictionaries']},
    {k:'ask', name:'Ask to borrow', e:'\ud83d\ude4b', items:['What school supplies do I need for class?','What else do I need?','I don\u2019t have a pencil.','Could I borrow one?','Sure, you can borrow one!','Thank you for your help.']},
    {k:'need', name:'I need ___ to ___', e:'\ud83d\udcac', items:['I need a pen to write.','I need a folder to hold my papers.','I need a calculator to solve math problems.','I need a backpack to carry my supplies.','I use a notebook every day.']}
  ] },
  'class-acts':{ title:'Class Acts', back:'/readings/launch-plus/u1-l7/', decks:[
    {k:'words', name:'Words', e:'\ud83c\udfc3', items:['find','hang out','learn','play','practice','solve','study','understand']},
    {k:'he', name:'He or I?', e:'\ud83d\udc64', items:['I play. She plays.','I study. He studies.','I practice. Mateo practices.','We solve. Jun solves.','They hang out. Amira hangs out.']},
    {k:'ask', name:'What do you do?', e:'\ud83d\udcac', items:['What do you do at school?','I play soccer and read books at school.','What else do you do at school?','I also hang out with friends and practice English.']},
    {k:'help', name:'Ask for help', e:'\ud83d\ude4b', items:['Don\u2019t be afraid to ask for help.','I don\u2019t understand the problem.','Can you help me, please?','Now I understand!','I do many things at school every day.']}
  ] },
  maam:{ title:'Ma\u2019am and Sir', back:'/readings/maam/', decks:[   /* T-589 */
    {k:'words', name:'Words', e:'\ud83d\ude42', items:['ma\u2019am','madam','sir']},
    {k:'say', name:'Say it', e:'\ud83d\udcac', items:['Thank you, ma\u2019am.','Yes, sir.','Excuse me, ma\u2019am.','Good morning, sir.','Excuse me, sir! You dropped this.']}
  ] }
};

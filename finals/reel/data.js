/* finals/reel/data.js — T-602 Story Reel final (Version 2). Readings = each episode's Level A captions, teasers cut.
   at:[paragraph,line] = the line a Find-it question points to. Never renumber: answers are saved by index. */
window.FINALS={
 "ep01": {
  "ep": "ep01",
  "num": 1,
  "title": "The New Student",
  "paras": [
   [
    "This is Galileo High School. It is Monday morning.",
    "This is Linh. She is new. She is from Vietnam.",
    "Linh thinks, “I am nervous.”",
    "Linh is short. She has long, straight, black hair."
   ],
   [
    "Linh walks into the classroom.",
    "Amira says, “Hi! I am Amira. What is your name?”",
    "Linh says, “My name is Linh.”",
    "Amira says, “Nice to meet you, Linh!”",
    "Amira is from Yemen. She wears a hijab. She is friendly. She is loud!",
    "Amira says, “Today we talk to every classmate. We ask questions!”",
    "Amira says, “Here is your paper. Find a question. Ask it. Then write the answer.”"
   ],
   [
    "Linh sees a tall boy. He has a soccer ball.",
    "Linh looks at her paper. She finds a question.",
    "Linh says, “Hi. Are you tall or short?”",
    "Mateo says, “I am tall! I am very tall!”",
    "Mateo says, “My name is Mateo. I am from Guatemala.”",
    "Linh says, “Sorry. Can you please repeat that?”",
    "Mateo says, “Sure! My name is Mateo. I am from Guatemala.”",
    "Linh writes the answer on her paper.",
    "Mateo says, “Are you tall or short?”",
    "Linh says, “I am short!”",
    "Mateo is tall. He has short, curly, black hair. He is athletic. He plays soccer."
   ],
   [
    "Linh finds the next question on her paper.",
    "Linh says, “Hi. Are you friendly or shy?”",
    "Paolo says, “Me? I am friendly! And dramatic!”",
    "Linh says, “What is your name?”",
    "Paolo says, “Paolo!”",
    "Linh says, “How do you spell your name?”",
    "Paolo says, “P-A-O-L-O.”",
    "Linh writes his name.",
    "Paolo is from the Philippines. He has wavy, brown hair. He is playful.",
    "Linh says, “You are funny!”"
   ],
   [
    "A boy stands in the corner. He has headphones.",
    "Linh says, “Hi. Are you musical?”",
    "Jun says, “Yes! I play the piano.”",
    "Linh writes the answer.",
    "This is Jun. He is from China. He has short, black hair and glasses. He is shy, but he is musical."
   ],
   [
    "Amira says, “Linh! What about you? Are you shy?”",
    "Linh says, “Yes. I am shy. But I am curious.”",
    "Amira says, “I am not shy. I am loud!”",
    "Everyone laughs."
   ],
   [
    "Linh looks at her paper. Now she compares. How are they the same? How are they different?",
    "Linh says, “Mateo and I both have black hair.”",
    "Linh says, “But Mateo is tall, and I am short.”",
    "Mateo says, “Do you like soccer?”",
    "Linh says, “No! I like drawing.”",
    "Amira says, “Me too! We both like drawing!”"
   ],
   [
    "Class is over. Linh is happy.",
    "Linh thinks, “I am not nervous now.”"
   ]
  ],
  "mem": [
   {
    "q": "Where is Linh from?",
    "o": [
     "Vietnam",
     "China",
     "Yemen",
     "Guatemala"
    ],
    "a": 0
   },
   {
    "q": "What does Jun play?",
    "o": [
     "the piano",
     "soccer",
     "the guitar",
     "the drums"
    ],
    "a": 0
   },
   {
    "q": "Who wears a hijab?",
    "o": [
     "Amira",
     "Linh",
     "Paolo",
     "Mateo"
    ],
    "a": 0
   }
  ],
  "find": [
   {
    "q": "How does Linh feel at the start?",
    "at": [
     0,
     2
    ],
    "st": "She feels …"
   },
   {
    "q": "How are Linh and Mateo the same?",
    "at": [
     6,
     1
    ],
    "st": "They both …"
   },
   {
    "q": "How does Linh feel at the end?",
    "at": [
     7,
     1
    ],
    "st": "At the end, she …"
   }
  ],
  "order": [
   "Linh walks into the classroom.",
   "Linh asks Mateo, “Are you tall or short?”",
   "Paolo spells his name: P-A-O-L-O.",
   "Jun says, “I play the piano.”",
   "Linh is not nervous now."
  ],
  "cmp": {
   "title": "Who is who?",
   "cols": [
    "Where is he or she from?",
    "What is he or she like?"
   ],
   "rows": [
    {
     "n": "Linh",
     "a": [
      "Vietnam",
      "shy but curious"
     ]
    },
    {
     "n": "Mateo",
     "a": [
      "Guatemala",
      "tall and athletic"
     ]
    },
    {
     "n": "Amira",
     "a": [
      "Yemen",
      "friendly and loud"
     ]
    },
    {
     "n": "Jun",
     "a": [
      "China",
      "shy but musical"
     ]
    }
   ],
   "opts": [
    [
     "China",
     "Guatemala",
     "Vietnam",
     "Yemen"
    ],
    [
     "friendly and loud",
     "shy but curious",
     "shy but musical",
     "tall and athletic"
    ]
   ],
   "pre": [
    [
     0,
     0
    ]
   ],
   "me": true,
   "frame": "Linh and ____ both ____. But ____ is ____, and Linh is ____."
  },
  "write": [
   {
    "t": "Meet Linh",
    "p": "Write to Linh. Say your name, where you are from, and one thing you like.",
    "st": "Hi Linh! My name is … I am from … I like …"
   },
   {
    "t": "Describe a friend",
    "p": "Choose one person from the story. Write 3–5 sentences: what he or she looks like, where he or she is from, and what he or she likes.",
    "st": "Mateo is tall. He has … He is from …"
   }
  ]
 },
 "ep02": {
  "ep": "ep02",
  "num": 2,
  "title": "The Backpack",
  "paras": [
   [
    "Class is over. Jun looks left. He looks right.",
    "Jun says, “My backpack! I can’t find my backpack.”",
    "Linh says, “What is in your backpack?”",
    "Jun says, “My notebook, my pencils, my calculator, and my music book.”",
    "Jun has an orange backpack. It has many things in it.",
    "Amira says, “Don’t worry. We can find it. Let’s go!”",
    "Linh thinks, “Where do students go at school? The library? The gym?”"
   ],
   [
    "First, they go to the library. Students read books in the library.",
    "Linh says, “Do you see a backpack?”",
    "Amira says, “I see books. Many books! But no backpack.”",
    "Jun says, “It is not in the library.”",
    "A student has one book. A library has many books."
   ],
   [
    "Next, they go to the gym. Students play sports in the gym.",
    "Mateo says, “Hi! Do you want to play?”",
    "Jun says, “No, sorry. I can’t find my backpack.”",
    "Mateo says, “Hmm. I have a backpack. But my backpack is red.”",
    "Mateo has a red backpack. Jun has an orange backpack.",
    "Mateo says, “Come on. I can help!”"
   ],
   [
    "Then they go back to the classroom. Paolo is there.",
    "Paolo says, “Jun! No backpack? Do you have a pencil?”",
    "Jun says, “No. I don’t have a pencil. I don’t have a notebook. Everything is in my backpack!”",
    "Jun says, “Could I borrow a pencil?”",
    "Paolo says, “Sure! You can borrow one. I have ten pencils!”",
    "Paolo has ten pencils. Now Jun has one pencil.",
    "Amira says, “Here. You can borrow my notebook.”",
    "Jun says, “Thank you!”"
   ],
   [
    "It is lunch time. Students eat lunch in the cafeteria.",
    "Mateo says, “I am hungry! Let’s eat first.”",
    "Amira says, “Mateo! The backpack!”",
    "Mateo says, “Okay, okay. Sorry.”",
    "They look under the tables. No backpack.",
    "Linh says, “Jun, think. Where do you go before class? Where do you go after class?”",
    "Jun thinks, “Before class, I am in the hallway. After class... I am in the music corner!”",
    "Linh says, “The music corner!”"
   ],
   [
    "They run to the music corner.",
    "Jun says, “My backpack! It is next to the piano!”",
    "Jun says, “I forgot it here. I am sorry, friends.”",
    "Jun forgot his backpack in the music corner. Now he has his backpack again.",
    "Paolo says, “Paolo the Great helps again!”",
    "Everyone laughs."
   ],
   [
    "Linh says, “Jun, what is in your backpack?”",
    "Jun says, “I have one notebook, two pencils, one calculator, and one music book.”",
    "Jun says, “Paolo, here is your pencil. Thank you.”",
    "Amira says, “I have a sketchbook and many pens!”",
    "Mateo says, “I have a soccer ball. And one pencil.”",
    "Linh thinks, “Everyone has different things.”"
   ]
  ],
  "mem": [
   {
    "q": "What color is Jun’s backpack?",
    "o": [
     "orange",
     "red",
     "blue",
     "green"
    ],
    "a": 0
   },
   {
    "q": "How many pencils does Paolo have?",
    "o": [
     "ten",
     "one",
     "two",
     "five"
    ],
    "a": 0
   },
   {
    "q": "What color is Mateo’s backpack?",
    "o": [
     "red",
     "orange",
     "black",
     "blue"
    ],
    "a": 0
   }
  ],
  "find": [
   {
    "q": "Where is the backpack at the end?",
    "at": [
     5,
     1
    ],
    "st": "It is …"
   },
   {
    "q": "Why does Jun need to borrow a pencil?",
    "at": [
     3,
     2
    ],
    "st": "He needs a pencil because …"
   },
   {
    "q": "Why is the backpack in the music corner?",
    "at": [
     5,
     2
    ],
    "st": "It is there because Jun …"
   }
  ],
  "order": [
   "They look in the library.",
   "They go to the gym.",
   "Jun borrows a pencil from Paolo.",
   "They look under the tables in the cafeteria.",
   "They find the backpack next to the piano."
  ],
  "cmp": {
   "title": "Who has what?",
   "cols": [
    "What does he or she have?"
   ],
   "rows": [
    {
     "n": "Jun",
     "a": [
      "an orange backpack"
     ]
    },
    {
     "n": "Mateo",
     "a": [
      "a red backpack"
     ]
    },
    {
     "n": "Paolo",
     "a": [
      "ten pencils"
     ]
    },
    {
     "n": "Amira",
     "a": [
      "a sketchbook and many pens"
     ]
    }
   ],
   "opts": [
    [
     "a red backpack",
     "a sketchbook and many pens",
     "an orange backpack",
     "ten pencils"
    ]
   ],
   "pre": [
    [
     0,
     0
    ]
   ],
   "me": true,
   "frame": "Jun has ____, but Mateo has ____."
  },
  "write": [
   {
    "t": "Tell the story",
    "p": "Where did they look for the backpack? Write 3–5 sentences.",
    "st": "First, they go to … Next, … Then, … Finally, …"
   },
   {
    "t": "Write to Jun",
    "p": "Jun forgot his backpack. Write Jun a short note. Give him one tip.",
    "st": "Dear Jun, Don’t worry. Next time, …"
   }
  ]
 },
 "ep03": {
  "ep": "ep03",
  "num": 3,
  "title": "What Class Do We Have Now?",
  "paras": [
   [
    "The bell rings. It is 10:15 in the morning.",
    "Mateo says, “Wait! What class do we have now?”",
    "Linh says, “I have science. My schedule says science.”",
    "Amira says, “I have art. I love art!”",
    "Every student has a schedule. A schedule tells you when you have each class.",
    "Jun says, “I have science too. Let’s go, Linh.”",
    "Mateo thinks, “P.E.? Math? Science? I don’t know!”"
   ],
   [
    "Mateo goes back to the ELD classroom. Paolo is there.",
    "Paolo says, “Mateo! What class do you have now?”",
    "Mateo says, “I think I have science.”",
    "Paolo says, “I have math. I have math on Tuesday at 10:20.”",
    "A schedule has days and times. Monday, Tuesday, Wednesday, Thursday, Friday.",
    "Mateo says, “Science! Room 214. I can find it!”"
   ],
   [
    "Mateo opens the door of the science lab.",
    "Mateo says, “Hello! I am here for science!”",
    "Linh says, “Mateo? You are not in this class.”",
    "Jun says, “Look at your schedule again.”",
    "Mateo reads his schedule again. He looks at the day.",
    "Mateo says, “Oh no. That is Monday. Today is Tuesday!”"
   ],
   [
    "Amira takes Mateo to the gym. She reads his schedule.",
    "Amira says, “Look. On Tuesday you have P.E. at 10:20.”",
    "Mateo says, “P.E.! My favorite class!”",
    "Mateo has P.E. on Tuesday and Thursday in the morning.",
    "Mateo says, “Thank you, Amira!”",
    "P.E. is Mateo’s favorite subject because he likes to play sports."
   ],
   [
    "In the afternoon, Amira has art. After science, Linh comes to the art room.",
    "Linh says, “What is your favorite subject?”",
    "Amira says, “My favorite subject is art because I like to draw.”",
    "Linh says, “My favorite subject is science because I like to do experiments.”",
    "Amira and Linh have different favorite subjects.",
    "Amira says, “Come to art on Thursday!”"
   ],
   [
    "At the end of the day, the friends talk about their schedules.",
    "Paolo says, “I have math in the morning. I have social studies in the afternoon.”",
    "Jun says, “I have music after lunch. Music is my favorite because I like to play the piano.”",
    "Mateo says, “I have P.E. before lunch. On Tuesday!”",
    "Linh says, “Monday, Tuesday, Wednesday, Thursday, Friday. Now I know my schedule.”",
    "Everyone has a different schedule. But everyone has lunch at the same time."
   ]
  ],
  "mem": [
   {
    "q": "What is Mateo’s favorite class?",
    "o": [
     "P.E.",
     "math",
     "art",
     "science"
    ],
    "a": 0
   },
   {
    "q": "What day is it in the story?",
    "o": [
     "Tuesday",
     "Monday",
     "Thursday",
     "Friday"
    ],
    "a": 0
   },
   {
    "q": "What time does the bell ring?",
    "o": [
     "10:15",
     "12:05",
     "8:40",
     "3:30"
    ],
    "a": 0
   }
  ],
  "find": [
   {
    "q": "Why is Mateo in the wrong room?",
    "at": [
     2,
     5
    ],
    "st": "He is in the wrong room because …"
   },
   {
    "q": "Why is art Amira’s favorite subject?",
    "at": [
     4,
     2
    ],
    "st": "Art is her favorite because …"
   },
   {
    "q": "Why is science Linh’s favorite subject?",
    "at": [
     4,
     3
    ],
    "st": "Science is her favorite because …"
   }
  ],
  "order": [
   "The bell rings. Mateo does not know his class.",
   "Mateo goes to the science lab.",
   "Mateo reads his schedule again.",
   "Amira takes Mateo to the gym.",
   "The friends talk about their schedules."
  ],
  "cmp": {
   "title": "Favorite subjects",
   "cols": [
    "Favorite subject",
    "Why?"
   ],
   "rows": [
    {
     "n": "Mateo",
     "a": [
      "P.E.",
      "he likes to play sports"
     ]
    },
    {
     "n": "Amira",
     "a": [
      "art",
      "she likes to draw"
     ]
    },
    {
     "n": "Linh",
     "a": [
      "science",
      "she likes to do experiments"
     ]
    },
    {
     "n": "Jun",
     "a": [
      "music",
      "he likes to play the piano"
     ]
    }
   ],
   "opts": [
    [
     "P.E.",
     "art",
     "music",
     "science"
    ],
    [
     "he likes to play sports",
     "he likes to play the piano",
     "she likes to do experiments",
     "she likes to draw"
    ]
   ],
   "pre": [
    [
     0,
     0
    ]
   ],
   "me": true,
   "frame": "Amira’s favorite subject is ____, but Linh’s favorite subject is ____."
  },
  "write": [
   {
    "t": "My schedule",
    "p": "Write 3–5 sentences about your own schedule.",
    "st": "In the morning, I have … After lunch, I have … My favorite subject is … because …"
   },
   {
    "t": "Write to Mateo",
    "p": "Mateo went to the wrong room. Write him a short note. Tell him how to read his schedule.",
    "st": "Dear Mateo, First, look at the day. Then, …"
   }
  ]
 },
 "ep04": {
  "ep": "ep04",
  "num": 4,
  "title": "What’s for Lunch Today?",
  "paras": [
   [
    "The bell rings. It is 12:05. It is lunch time.",
    "Mateo says, “Finally! I am so hungry.”",
    "Linh says, “Where do we eat?”",
    "Amira says, “In the cafeteria! Come with me.”",
    "Linh is new. She does not know the steps.",
    "Linh thinks, “What do I do first?”"
   ],
   [
    "First, they wait in line. The line is long.",
    "Amira says, “First, wait in line. Then, take a tray.”",
    "Linh says, “A tray? Okay. I have a tray.”",
    "Amira says, “Also, take a napkin, a fork, and a spoon.”",
    "Mateo says, “Next, choose your food! I choose pizza.”",
    "First, Then, Also, Next, Finally. These words tell the order."
   ],
   [
    "Linh says, “I choose rice and beans, please.”",
    "Jun says, “I choose salad. And milk.”",
    "Then, Linh walks to a table with her tray.",
    "Amira says, “Linh! Wait!”",
    "Linh says, “What? What is wrong?”",
    "Amira says, “Your drink! You forgot a drink.”"
   ],
   [
    "Then, they look for a seat. The cafeteria is full.",
    "Mateo says, “There are no empty seats!”",
    "Paolo says, “Look! This table is empty. Five seats!”",
    "Then, they find an empty table and sit down.",
    "Jun says, “This food is delicious!”"
   ],
   [
    "Linh says, “In Vietnam, I eat lunch at home. I eat rice.”",
    "Mateo says, “In Guatemala, I eat lunch at home too. With my family.”",
    "Amira says, “Here, we eat lunch at school. It is different.”",
    "After they eat, they clean up the table.",
    "Mateo says, “Okay! Let’s go!”",
    "Jun says, “Mateo! Finally, clean up the table.”",
    "Mateo says, “Oops. Sorry!”"
   ],
   [
    "The bell rings again. Lunch is over.",
    "Linh says, “That is easy! First, wait in line. Then, take a tray.”",
    "Amira says, “Now you know!”",
    "Linh looks at her schedule. Her next class is in Room 318."
   ]
  ],
  "mem": [
   {
    "q": "What does Mateo choose?",
    "o": [
     "pizza",
     "salad",
     "rice and beans",
     "soup"
    ],
    "a": 0
   },
   {
    "q": "What time is lunch?",
    "o": [
     "12:05",
     "10:15",
     "3:00",
     "8:40"
    ],
    "a": 0
   },
   {
    "q": "Who forgot a drink?",
    "o": [
     "Linh",
     "Jun",
     "Mateo",
     "Paolo"
    ],
    "a": 0
   }
  ],
  "find": [
   {
    "q": "Why does Linh ask, “What do I do first?”",
    "at": [
     0,
     4
    ],
    "st": "She asks because …"
   },
   {
    "q": "Why does Amira say, “Linh! Wait!”?",
    "at": [
     2,
     5
    ],
    "st": "Amira says wait because Linh …"
   },
   {
    "q": "Why can’t they sit down at first?",
    "at": [
     3,
     0
    ],
    "st": "They can’t sit because …"
   }
  ],
  "order": [
   "They wait in line.",
   "They take a tray.",
   "They choose their food.",
   "They find an empty table.",
   "They clean up the table."
  ],
  "cmp": {
   "title": "Lunch here and lunch at home",
   "cols": [
    "Where do they eat lunch?"
   ],
   "rows": [
    {
     "n": "Linh in Vietnam",
     "a": [
      "at home"
     ]
    },
    {
     "n": "Mateo in Guatemala",
     "a": [
      "at home"
     ]
    },
    {
     "n": "At Galileo",
     "a": [
      "at school"
     ]
    }
   ],
   "opts": [
    [
     "at home",
     "at school"
    ]
   ],
   "pre": [
    [
     0,
     0
    ]
   ],
   "me": true,
   "frame": "In Vietnam, Linh eats lunch ____, but at Galileo she eats lunch ____."
  },
  "write": [
   {
    "t": "Tell the steps",
    "p": "A new student asks you, “How do I get lunch?” Write 3–5 sentences.",
    "st": "First, … Then, … Next, … Finally, …"
   },
   {
    "t": "Write to Linh",
    "p": "Linh forgot her drink. Write her a short note. Give her one tip.",
    "st": "Dear Linh, Don’t worry. …"
   }
  ]
 },
 "ep05": {
  "ep": "ep05",
  "num": 5,
  "title": "Where Is Room 318?",
  "paras": [
   [
    "Lunch is over. Linh has science in Room 318.",
    "Linh thinks, “Room 318. Where is it?”",
    "The hallway is very loud.",
    "Linh says, “Hi, Paolo! How do I get to Room 318?”",
    "Paolo says, “Room 118? Easy! Go straight. Then, turn left.”",
    "Linh says, “So first I go straight, and then I turn left?”",
    "Paolo says, “Yes! That is how you get there.”"
   ],
   [
    "Linh goes straight. Then, she turns left.",
    "She sees an open door. The number is 118.",
    "Linh says, “Hello? Is this science?”",
    "Amira says, “Linh! No, this is art. This is Room 118.”",
    "Linh says, “118? But I need Room 318!”",
    "Amira says, “Room 318 is upstairs. It is on the third floor.”"
   ],
   [
    "Linh walks back to the stairs. Jun is there.",
    "Linh says, “Jun! How do I get to Room 318?”",
    "Jun says, “Look at the map. The star is you.”",
    "Jun says, “Now find Room 318. It is on floor 3.”",
    "Jun says, “First, go upstairs. Then, turn right.”",
    "Linh says, “So first I go upstairs, and then I turn right?”",
    "Jun says, “Yes! That is how you get to Room 318.”"
   ],
   [
    "First, Linh goes through the door. Then, she goes upstairs.",
    "Mateo says, “Hi, Linh! I am going downstairs.”",
    "Linh says, “Outside? Why?”",
    "Mateo says, “I have P.E. It is outside today.”",
    "Linh says, “Science is inside. Good! Bye, Mateo!”",
    "Mateo goes down. Linh goes up. Floor 2. Floor 3!"
   ],
   [
    "Next, Linh turns right. She goes straight.",
    "Linh says, “318! I found it!”",
    "Paolo says, “Linh? You are in my science class?”",
    "Linh says, “Yes! I said 318. Not 118!”",
    "Paolo says, “Oh no! Sorry, Linh!”",
    "Linh says, “It is okay. Now I can read the map!”"
   ],
   [
    "The bell rings. Linh is in science. She is on time!",
    "Jun says, “You found it!”",
    "Linh says, “Thank you, Jun. The map helps!”"
   ]
  ],
  "mem": [
   {
    "q": "What room does Linh need?",
    "o": [
     "318",
     "118",
     "214",
     "108"
    ],
    "a": 0
   },
   {
    "q": "What class does Linh have?",
    "o": [
     "science",
     "art",
     "P.E.",
     "math"
    ],
    "a": 0
   },
   {
    "q": "Who has P.E. outside?",
    "o": [
     "Mateo",
     "Jun",
     "Paolo",
     "Amira"
    ],
    "a": 0
   }
  ],
  "find": [
   {
    "q": "Where is Room 318?",
    "at": [
     1,
     5
    ],
    "st": "Room 318 is …"
   },
   {
    "q": "Why did Paolo give the wrong directions?",
    "at": [
     4,
     3
    ],
    "st": "He gave the wrong directions because …"
   },
   {
    "q": "What helps Linh find the room?",
    "at": [
     5,
     2
    ],
    "st": "… helps her."
   }
  ],
  "order": [
   "Paolo says, “Go straight. Then, turn left.”",
   "Linh finds Room 118. It is art.",
   "Jun shows Linh the map.",
   "Linh goes upstairs.",
   "Linh finds Room 318."
  ],
  "cmp": {
   "title": "Two sets of directions",
   "cols": [
    "First",
    "Then"
   ],
   "rows": [
    {
     "n": "Paolo’s directions",
     "a": [
      "go straight",
      "turn left"
     ]
    },
    {
     "n": "Jun’s directions",
     "a": [
      "go upstairs",
      "turn right"
     ]
    }
   ],
   "opts": [
    [
     "go straight",
     "go upstairs",
     "turn left",
     "turn right"
    ],
    [
     "go straight",
     "go upstairs",
     "turn left",
     "turn right"
    ]
   ],
   "pre": [
    [
     0,
     0
    ]
   ],
   "me": false,
   "frame": "Paolo says ____, but Jun says ____."
  },
  "write": [
   {
    "t": "Give directions",
    "p": "A new student is in our classroom. Tell them how to get to the cafeteria. Write 3–5 sentences.",
    "st": "First, go … Then, turn … Next, …"
   },
   {
    "t": "Write to Linh",
    "p": "Write to Linh about a time you got lost, or a time someone helped you.",
    "st": "Dear Linh, One time I …"
   }
  ]
 }
};

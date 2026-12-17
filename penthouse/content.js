/* penthouse/content.js — T-600 (Dec 2026). Act 1, opening slice: start + 4 scenes.
   Tokens: {NAME} player name · {S}/{s} she/he/they · {o} her/him/them · {p} her/his/their · {is} is/are · {was} was/were · {works} works/work · {has} has/have
   Step kinds (T-607 adds order + listen): order = do the jobs in the order the text says · listen = hear a talk in parts, then answer (words go to the Heard notebook)
   say = talk (tap → popup to record for +1; speak first → +2) · do = an action (no popup) · all = tap every choice once.
   fx: friendship change for the person you talk to. clue: adds a line to your clue notebook (optional, never scored). */
window.PH={
 slug:'penthouse', unit:'game-penthouse', TABLE:'eld103_donow', trSlug:'penthouse',
 SPEAK_MAX:4,
 PRON:{m:{S:'He',s:'he',o:'him',p:'his',is:'is',was:'was',works:'works',has:'has'},
       f:{S:'She',s:'she',o:'her',p:'her',is:'is',was:'was',works:'works',has:'has'},
       n:{S:'They',s:'they',o:'them',p:'their',is:'are',was:'were',works:'work',has:'have'}},
 PEOPLE:{leo:'Leo',alex:'Alex',dee:'Dee'},
 NAMES:{nb:'Neighbors',you:'You'},
 DIRS:{
  start:'Welcome to The Penthouse! Type your name. Then choose who Alex is.',
  speak:'Next: say your answer out loud. Tap the microphone.',
  next:'Next: tap the green button to go on.',
  all:'Next: do the jobs in Alex\'s order. Tap the green buttons.',
  listen:'Next: listen to the neighbors. Tap Listen more.',
  question:'Next: answer the question.',
  rec:'Want +1 more? Read it into the microphone.',
  done:'You finished this part.'
 },
 SCENES:[
  {id:'elev',name:'The elevator',art:'elev',
   narr:['It is morning. You live on the eleventh floor of an apartment building in San Francisco.','You get in the elevator to go to class. A man is already inside. He is coming down from the top floor: the penthouse.'],
   steps:[
    {who:'leo',line:'Hey! How are you?',kind:'say',ch:[
     {t:"I'm good. And you?",fx:1,note:'Leo likes this: friendly',r:"I'm great, thanks!"},
     {t:"I'm tired. Long day.",fx:0,note:'Leo asks why',r:'Oh no! I hope you can rest tonight.'},
     {t:'Nice scarf!',fx:1,note:'Bold! Leo laughs',r:'Ha! Thank you! It is new.'},
     {t:'Say nothing.',fx:-1,act:'Stay quiet',note:'Awkward…',r:'… OK. (Leo looks at the floor.)'}]},
    {who:'leo',line:"I'm Leo. I live upstairs, in the penthouse. What's your name?",kind:'say',ch:[
     {t:'My name is {NAME}.',fx:1,note:'Friendly',r:'Nice to meet you, {NAME}!'},
     {t:"I'm {NAME}. Nice to meet you.",fx:1,note:'Polite',r:'Nice to meet you too!'},
     {t:'What happened to your hand?',fx:0,note:'You see a bandage…',r:'Oh, this? I cut it… cooking. Ha ha! I am a terrible cook!',clue:'Leo has a bandage on his hand. He says he cut it cooking.'}]},
    {who:'leo',line:'Do you live on the eleventh floor?',kind:'say',ch:[
     {t:'Yes. I live with my partner, Alex.',fx:1,note:'Leo wants to meet Alex',r:'Cool! I want to meet {o} someday.'},
     {t:'Yes. I live in apartment 11B.',fx:1,note:'Friendly',r:'Nice! We are neighbors!'},
     {t:'Why do you want to know?',fx:-1,note:'Not friendly',r:'Oh… no reason. Sorry.'}]},
    {who:'leo',line:'Here is the lobby. Have a good day!',kind:'say',ch:[
     {t:'You too! See you later!',fx:1,note:'Friendly',r:'Bye!'},
     {t:'Bye, Leo! Have a good night.',fx:1,note:'Very friendly',r:'You too, {NAME}!'},
     {t:'Bye.',fx:0,note:'OK',r:'(Leo smiles and leaves.)'}]},
    {who:'nb',kind:'listen',art:'lobby',pre:['The door opens. Leo walks outside very fast.','You walk through the lobby. Two neighbors are talking at the mailboxes. Listen!'],
     line:'Listen to the neighbors.',
     parts:[['m','Did you see the guy from the penthouse?'],['w','Leo? He never has visitors. Never.'],['m','Well, now he talks to everybody. Strange!']],
     q:'What does the woman say about Leo?',
     ch:[{t:'He never has visitors.',ok:1},{t:'He has a new dog.'},{t:'He is moving away.'}],
     hint:'Listen to part 2 again. The woman talks in part 2.',
     clue:'A neighbor says Leo never has visitors.'}],
   hs:{phbtn:{label:'the elevator buttons',s:['There is a small red stain on the L button.','Leo pressed that button with his bandaged hand.','Is that… paint?'],clue:'There is a red stain on the L (lobby) button. Leo pressed it.'}},
   end:['You go outside to class.','Want to look closer? Tap the elevator buttons in the picture.']},
  {id:'apt',name:'Texting Alex',art:'apt',
   narr:['After class, you go home. Alex is at work. {S} {works} at a hospital.','Your phone buzzes. It is a text from Alex.'],
   steps:[
    {who:'alex',phone:true,line:'Hi! How is your day?',kind:'say',ch:[
     {t:'Good! I met our neighbor, Leo.',fx:1,note:'Alex is surprised',r:'Leo from the penthouse? He is so quiet. He never talks to anybody!'},
     {t:"It's OK. I'm bored.",fx:0,note:'Alex has an idea',r:'Ha! I have a job for you…'},
     {t:'Busy! How is work?',fx:1,note:'Alex likes that you asked',r:'Crazy busy! Ten patients already.'}]},
    {who:'alex',phone:true,line:'Can you clean the kitchen before I come home?',kind:'say',ch:[
     {t:'Sure! No problem.',fx:1,note:'Alex is happy',r:'Thank you! You are the best.'},
     {t:'OK, but you cook dinner!',fx:1,note:'Alex laughs',r:'Deal! Ha ha.'},
     {t:'Ugh. Fine.',fx:0,note:'Not very nice',r:'Thanks… I think?'}]},
    {who:'alex',phone:true,line:'First, wash the dishes. Then, take out the trash. Last, sweep the floor.',kind:'order',hint:'Read Alex\'s text again. What is first?',ch:[
     {t:'Wash the dishes.',act:'Do this',r:'The dishes are clean.'},
     {t:'Take out the trash.',act:'Do this',r:'The trash is outside.'},
     {t:'Sweep the floor.',act:'Do this',r:'The floor is clean.'}],r:'The kitchen is clean! You send Alex a picture.'},
    {who:'alex',phone:true,line:'Wow! It looks great. See you at seven!',kind:'say',ch:[
     {t:'See you at seven!',fx:1,note:'Friendly',r:'Bye!'},
     {t:'I love you!',fx:1,note:'Sweet',r:'I love you too!'},
     {t:'Bring snacks!',fx:0,note:'Ha',r:'Ha ha. Maybe!'}]}]},
  {id:'park',name:'Golden Gate Park',art:'park',
   narr:['You have time before Alex comes home. You go to Golden Gate Park.'],
   steps:[
    {who:'you',line:'What do you want to do in the park?',kind:'do',ch:[
     {t:'Go for a run.',act:'Do this',r:'You run around the lake. You feel great!'},
     {t:'Ride a bike.',act:'Do this',r:'You ride a bike on the path. The wind is cool.'},
     {t:'Play soccer.',act:'Do this',r:'You play soccer with some kids. You score a goal!'}]},
    {who:'dee',line:'Sorry! Biscuit loves people. Is he bothering you?',pre:['A little brown dog runs to you. A woman runs after him.'],kind:'say',ch:[
     {t:"It's OK! I love dogs.",fx:1,note:'Dee is happy',r:'Oh good! He loves you too.'},
     {t:"No problem. What's his name?",fx:1,note:'Dee likes you',r:"His name is Biscuit. I'm Dee. I walk dogs for my job."},
     {t:'Please hold your dog.',fx:0,note:'OK',r:'Sorry, sorry! Biscuit, come!'}]},
    {who:'dee',line:'Do you live near here?',kind:'say',ch:[
     {t:'Yes, I live on Clement Street.',fx:1,note:'Dee lives near you',r:'Me too! I walk dogs in your building. Maybe I will see you!'},
     {t:'Yes. Do you?',fx:1,note:'Friendly',r:'Yes! I walk dogs all over the Richmond.'},
     {t:'Sorry, I have to go.',fx:0,note:'OK',r:'OK! Bye! Say bye, Biscuit!'}]}],
   end:['Dee waves. Biscuit barks: "Woof!"','You go home and take a shower.']},
  {id:'dinner',name:'Dinner with Alex',art:'dinner',
   narr:['Seven o\'clock. The door opens. Alex is home.'],
   steps:[
    {who:'alex',line:"I'm home! I'm so hungry.",kind:'say',ch:[
     {t:'Welcome home! How was work?',fx:1,note:'Alex feels loved',r:'Long! But I am happy to be home.'},
     {t:"Hi! I'm hungry too!",fx:1,note:'Alex laughs',r:'Then let\'s cook!'},
     {t:"Shh. I'm watching TV.",fx:-1,note:'Not nice',r:'Wow. Hi to you too.'}]},
    {who:'you',line:'What do you cook?',kind:'do',ch:[
     {t:'Pasta with tomato sauce.',act:'Cook this',r:'Alex says, "Mmm! My favorite!"'},
     {t:'Fried rice with eggs.',act:'Cook this',r:'Alex says, "Smells so good!"'},
     {t:'Tacos.',act:'Cook this',r:'Alex says, "Taco night! Yes!"'}]},
    {who:'alex',line:'Look! There is a paper under the door. It is an invitation!',pre:['You hear a sound at the door. A paper slides under it.'],note2:'PARTY! Saturday, 8 p.m. At the Penthouse. Everybody is welcome! — Leo',kind:'say',ch:[
     {t:'A party at Leo\'s! He was really friendly today.',fx:1,note:'Alex is surprised',r:'Really? Leo never has parties. He is so shy!'},
     {t:"Let's go! It will be fun.",fx:1,note:'Alex smiles',r:'I wish I could!'},
     {t:"Hmm. That's strange.",fx:1,note:'Alex agrees',r:'Right? Very strange. Leo is usually SO quiet.'}]},
    {who:'alex',line:'I work Saturday night. I can\'t go. But you can go! Put it in your calendar.',kind:'cal'},
    {who:'alex',line:'Send me pictures from the party, OK?',kind:'say',ch:[
     {t:"OK! I'll send you a selfie.",fx:1,note:'Alex is happy',r:'Yay! Have fun!'},
     {t:"Sure. I'll tell you everything.",fx:1,note:'Alex is happy',r:'Everything! Promise?'},
     {t:"I don't want to go without you.",fx:0,note:'Sweet, but…',r:'Go! Have fun! Please?'}]}],
   hs:{door:{label:'the invitation',s:['There is a small red spot on the corner of the invitation.','Is that… ketchup?','Alex says: "Ew. I hope it\'s ketchup."'],clue:'There is a red spot on Leo\'s party invitation.'}},
   end:['Saturday is coming. What will happen at the party?','To be continued…']}
 ],
 CAL:{day:'Saturday',answer:['party','leo'],hint:'Type: Party at Leo\'s, 8 p.m.'}
};

// Test: summary for the January pololetní test – past simple (statements, negatives, questions),
// too much / too many / (not) enough, present perfect, past continuous, and mixing the tenses.
School.register({
  id: "5-anglictina-pololetka-unit1-4-test",
  sections: [
    {
      id: "past-simple-statements",
      title: "Past simple – statements",
      icon: "1️⃣",
      type: "choice",
      instructions: "Choose the correct past simple form.",
      pick: "auto",
      items: [
        { prompt: "Last summer we ___ to Italy. (go)", options: ["went", "goed", "gone"], answer: "went", explanation: "go – went" },
        { prompt: "I ___ a kangaroo at the zoo. (see)", options: ["saw", "seed", "seen"], answer: "saw", explanation: "see – saw" },
        { prompt: "She ___ tennis yesterday. (play)", options: ["played", "plaid", "playd"], answer: "played", explanation: "play → played" },
        { prompt: "The bus ___ at two o'clock. (stop)", options: ["stopped", "stoped", "stopt"], answer: "stopped", explanation: "stop → stopped (pp)" },
        { prompt: "My brother ___ the heavy bag. (carry)", options: ["carried", "carryed", "carred"], answer: "carried", explanation: "carry → carried (y → ied)" },
        { prompt: "We ___ pizza for dinner. (have)", options: ["had", "haved", "has"], answer: "had", explanation: "have – had" },
        { prompt: "Ivan ___ his jacket on the train. (lose)", options: ["lost", "losed", "lose"], answer: "lost", explanation: "lose – lost" },
        { prompt: "I ___ a present for Mum. (buy)", options: ["bought", "buyed", "brought"], answer: "bought", explanation: "buy – bought" },
        { prompt: "The boy ___ off his bike. (fall)", options: ["fell", "falled", "felt"], answer: "fell", explanation: "fall – fell" },
        { prompt: "They ___ a fish in the river. (catch)", options: ["caught", "catched", "cought"], answer: "caught", explanation: "catch – caught" },
        { prompt: "We ___ home at six. (come)", options: ["came", "comed", "come"], answer: "came", explanation: "come – came" },
        { prompt: "It ___ very cold last night. (be)", options: ["was", "were", "did"], answer: "was", explanation: "it → was" }
      ]
    },
    {
      id: "past-simple-negatives-questions",
      title: "Past simple – negatives and questions",
      icon: "❓",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "I ___ see any snakes.", options: ["didn't", "don't", "wasn't"], answer: "didn't", explanation: "didn't + 1. tvar." },
        { prompt: "She didn't ___ to school yesterday.", options: ["go", "went", "gone"], answer: "go", explanation: "Po didn't je 1. tvar." },
        { prompt: "___ you see any interesting animals?", options: ["Did", "Were", "Have"], answer: "Did", explanation: "Did + osoba + 1. tvar?" },
        { prompt: "Did you ___ the film?", options: ["like", "liked", "likes"], answer: "like", explanation: "Po did je 1. tvar." },
        { prompt: "Where ___ you go on holiday?", options: ["did", "were", "was"], answer: "did", explanation: "Where did you go?" },
        { prompt: "What did Frank ___ on his first day?", options: ["do", "did", "done"], answer: "do", explanation: "What did he do?" },
        { prompt: "Did you enjoy the trip? – Yes, I ___.", options: ["did", "was", "enjoyed"], answer: "did", explanation: "Yes, I did." },
        { prompt: "Did they win the match? – No, they ___.", options: ["didn't", "weren't", "don't"], answer: "didn't", explanation: "No, they didn't." },
        { prompt: "___ you tired after the trip?", options: ["Were", "Did", "Was"], answer: "Were", explanation: "be → Were you …? (bez did)" },
        { prompt: "The film ___ very good. I didn't like it.", options: ["wasn't", "didn't", "weren't"], answer: "wasn't", explanation: "be → wasn't (bez did)" },
        { prompt: "Which question is correct?", options: ["Did you eat the cake?", "Did you ate the cake?", "Do you ate the cake?"], answer: "Did you eat the cake?", explanation: "Did + you + 1. tvar." },
        { prompt: "didn't: which sentence is correct?", options: ["We didn't go by train.", "We didn't went by train.", "We not went by train."], answer: "We didn't go by train.", explanation: "didn't + 1. tvar." }
      ]
    },
    {
      id: "past-simple-write",
      title: "Past simple – write",
      icon: "✏️",
      type: "write",
      instructions: "Write the verb in the past simple. Use didn't if you see (not).",
      pick: "auto",
      items: [
        { prompt: "We ___ by plane. (fly)", answer: "flew", explanation: "fly – flew" },
        { prompt: "I ___ my homework. (not do)", answer: "didn't do", accept: ["did not do"], explanation: "didn't + do" },
        { prompt: "She ___ a letter to her grandma. (write)", answer: "wrote", explanation: "write – wrote" },
        { prompt: "They ___ the museum. (visit)", answer: "visited", explanation: "visit → visited" },
        { prompt: "He ___ breakfast this morning. (not eat)", answer: "didn't eat", accept: ["did not eat"], explanation: "didn't + eat" },
        { prompt: "I ___ my friends in the park. (meet)", answer: "met", explanation: "meet – met" },
        { prompt: "We ___ a lot of photos. (take)", answer: "took", explanation: "take – took" },
        { prompt: "Mum ___ the door. (open)", answer: "opened", explanation: "open → opened" }
      ]
    },
    {
      id: "too-enough",
      title: "too much / too many / (not) enough",
      icon: "⚖️",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "There are ___ people on the bus. I can't sit down.", options: ["too many", "too much", "enough"], answer: "too many", explanation: "people (počitatelné) → too many." },
        { prompt: "Don't put ___ sugar in my tea.", options: ["too much", "too many", "enough many"], answer: "too much", explanation: "sugar (nepočitatelné) → too much." },
        { prompt: "We've got ___ homework today. I can't do it all!", options: ["too much", "too many", "not enough"], answer: "too much", explanation: "homework je nepočitatelné → too much." },
        { prompt: "I can't buy it. I haven't got ___ money.", options: ["enough", "too much", "too many"], answer: "enough", explanation: "haven't got enough = mám málo." },
        { prompt: "There aren't ___ chairs for everyone.", options: ["enough", "too much", "much"], answer: "enough", explanation: "not enough + chairs." },
        { prompt: "He ate ___ sweets and now he feels ill.", options: ["too many", "too much", "enough"], answer: "too many", explanation: "sweets → too many." },
        { prompt: "It's ___ hot. Let's stay inside.", options: ["too", "too much", "enough"], answer: "too", explanation: "too + přídavné jméno." },
        { prompt: "I'm not old ___ to drive a car.", options: ["enough", "too", "too much"], answer: "enough", explanation: "přídavné jméno + enough." },
        { prompt: "There's ___ noise. I can't hear you!", options: ["too much", "too many", "enough"], answer: "too much", explanation: "noise (nepočitatelné) → too much." },
        { prompt: "We didn't have ___ time to finish the test.", options: ["enough", "too many", "many"], answer: "enough", explanation: "not enough time = málo času." },
        { prompt: "warm enough: which sentence is correct?", options: ["The water isn't warm enough.", "The water isn't enough warm.", "The water isn't too much warm."], answer: "The water isn't warm enough.", explanation: "enough stojí za přídavným jménem." },
        { prompt: "enough eggs: which sentence is correct?", options: ["We haven't got enough eggs.", "We haven't got eggs enough.", "We haven't got too much eggs."], answer: "We haven't got enough eggs.", explanation: "enough stojí před podstatným jménem." }
      ]
    },
    {
      id: "present-perfect",
      title: "Present perfect",
      icon: "🌟",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "I have ___ to Brazil. (be)", options: ["been", "was", "be"], answer: "been", explanation: "be – was – been" },
        { prompt: "Have you ever ___ a camel? (see)", options: ["seen", "saw", "see"], answer: "seen", explanation: "see – saw – seen" },
        { prompt: "She ___ never eaten sushi.", options: ["has", "have", "is"], answer: "has", explanation: "she → has." },
        { prompt: "We ___ just finished our homework.", options: ["have", "has", "are"], answer: "have", explanation: "we → have." },
        { prompt: "Have you ever swum in the sea? – Yes, I ___.", options: ["have", "did", "am"], answer: "have", explanation: "Yes, I have." },
        { prompt: "I haven't finished my project ___.", options: ["yet", "already", "just"], answer: "yet", explanation: "yet – na konci záporné věty." },
        { prompt: "Our team has ___ the match! (win)", options: ["won", "win", "winned"], answer: "won", explanation: "win – won – won" },
        { prompt: "I've lived here ___ 2020.", options: ["since", "for", "ago"], answer: "since", explanation: "Bod v čase → since." },
        { prompt: "She's been at this school ___ five years.", options: ["for", "since", "ago"], answer: "for", explanation: "Délka → for." },
        { prompt: "Tom isn't here. He's ___ to the shop.", options: ["gone", "been", "go"], answer: "gone", explanation: "gone = odešel a je tam." },
        { prompt: "Which sentence is correct?", options: ["I went to Spain last year.", "I have been to Spain last year.", "I have went to Spain last year."], answer: "I went to Spain last year.", explanation: "last year → past simple." },
        { prompt: "never: which sentence is correct?", options: ["I have never been to a concert.", "I haven't never been to a concert.", "I have never went to a concert."], answer: "I have never been to a concert.", explanation: "never bez not + 3. tvar." }
      ]
    },
    {
      id: "past-continuous",
      title: "Past continuous",
      icon: "⏳",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "I ___ reading when you called.", options: ["was", "were", "did"], answer: "was", explanation: "I → was." },
        { prompt: "They ___ playing in the garden.", options: ["were", "was", "did"], answer: "were", explanation: "they → were." },
        { prompt: "What ___ you doing at 8 o'clock?", options: ["were", "was", "did"], answer: "were", explanation: "What were you doing?" },
        { prompt: "Was she sleeping? – No, she ___.", options: ["wasn't", "weren't", "didn't"], answer: "wasn't", explanation: "No, she wasn't." },
        { prompt: "___ I was cooking, my brother was watching TV.", options: ["While", "Who", "Why"], answer: "While", explanation: "while + dlouhý děj." },
        { prompt: "We were driving ___ the tyre burst.", options: ["when", "while", "who"], answer: "when", explanation: "when + krátký děj." },
        { prompt: "Dad was repairing the tyre when a bus ___.", options: ["arrived", "was arriving", "arrives"], answer: "arrived", explanation: "Krátký děj → past simple." },
        { prompt: "We ___ going too fast. We were lucky!", options: ["weren't", "wasn't", "didn't"], answer: "weren't", explanation: "we → weren't." },
        { prompt: "Mum was ___ her violin.", options: ["playing", "played", "plays"], answer: "playing", explanation: "was + -ing." },
        { prompt: "They were ___ in the lake.", options: ["swimming", "swiming", "swim"], answer: "swimming", explanation: "swim → swimming." }
      ]
    },
    {
      id: "mixed-tenses",
      title: "Mix: which tense?",
      icon: "🔀",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "I ___ to the cinema yesterday.", options: ["went", "have been", "was going"], answer: "went", explanation: "yesterday → past simple." },
        { prompt: "___ you ever been to London?", options: ["Have", "Did", "Were"], answer: "Have", explanation: "ever → present perfect." },
        { prompt: "At 7 o'clock yesterday I ___ dinner.", options: ["was having", "have had", "have"], answer: "was having", explanation: "V tu chvíli zrovna probíhalo → past continuous." },
        { prompt: "She ___ her leg when she was skiing.", options: ["broke", "has broken", "was breaking"], answer: "broke", explanation: "Krátký děj → past simple." },
        { prompt: "We ___ in this house since 2018.", options: ["have lived", "lived", "were living"], answer: "have lived", explanation: "since + trvá dodnes → present perfect." },
        { prompt: "Two days ago Tom ___ his phone.", options: ["lost", "has lost", "was losing"], answer: "lost", explanation: "two days ago → past simple." },
        { prompt: "I haven't ___ that film yet.", options: ["seen", "saw", "see"], answer: "seen", explanation: "haven't + 3. tvar." },
        { prompt: "While we ___ for the bus, it started to rain.", options: ["were waiting", "waited", "have waited"], answer: "were waiting", explanation: "while + past continuous." },
        { prompt: "___ you go to school yesterday?", options: ["Did", "Have", "Were"], answer: "Did", explanation: "yesterday → Did you go?" },
        { prompt: "I've ___ finished. Look!", options: ["just", "yet", "ago"], answer: "just", explanation: "just = právě." }
      ]
    },
    {
      id: "mixed-write",
      title: "Mix: write the correct form",
      icon: "✍️",
      type: "write",
      instructions: "Write the correct form of the verb in brackets.",
      pick: "auto",
      items: [
        { prompt: "Last week we ___ a castle. (visit)", answer: "visited", explanation: "last week → past simple." },
        { prompt: "I was ___ TV when the lights went out. (watch)", answer: "watching", explanation: "was + -ing." },
        { prompt: "Have you ever ___ a horse? (ride)", answer: "ridden", explanation: "ride – rode – ridden" },
        { prompt: "She has ___ her keys. She can't find them. (lose)", answer: "lost", explanation: "lose – lost – lost" },
        { prompt: "They ___ at home yesterday. They were at school. (not be)", answer: "weren't", accept: ["were not"], explanation: "they → weren't." },
        { prompt: "My parents ___ sleeping when I came home. (be)", answer: "were", explanation: "they → were + -ing." },
        { prompt: "He ___ his homework yesterday. (not finish)", answer: "didn't finish", accept: ["did not finish"], explanation: "didn't + 1. tvar." },
        { prompt: "We have ___ here for two hours. (be)", answer: "been", explanation: "have been + for." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["Did", "you", "see", "any", "animals?"], answer: "Did you see any animals?" },
        { words: ["We", "didn't", "have", "enough", "time."], answer: "We didn't have enough time." },
        { words: ["Have", "you", "ever", "been", "to", "Spain?"], answer: "Have you ever been to Spain?" },
        { words: ["I", "was", "sleeping", "when", "the", "phone", "rang."], answer: "I was sleeping when the phone rang." },
        { words: ["There", "are", "too", "many", "cars", "here."], answer: "There are too many cars here." }
      ]
    },
    {
      id: "listening",
      title: "Listening",
      icon: "🎧",
      type: "choice",
      instructions: "Listen and answer the question.",
      pick: "auto",
      items: [
        { say: "Last weekend I went to the mountains with my dad. We didn't take the car, we went by train.", prompt: "How did they travel?", options: ["By train.", "By car.", "By bus."], answer: "By train." },
        { say: "Did you see the eagle? No, I didn't. I was looking at the butterflies.", prompt: "What was the girl looking at?", options: ["Butterflies.", "An eagle.", "A camel."], answer: "Butterflies." },
        { say: "I can't eat all this pasta. There's too much on my plate!", prompt: "What is the problem?", options: ["There is too much food.", "There isn't enough food.", "The pasta is cold."], answer: "There is too much food." },
        { say: "We can't play football. There aren't enough players. We need two more.", prompt: "Why can't they play?", options: ["Not enough players.", "Too many players.", "No ball."], answer: "Not enough players." },
        { say: "I've been to France and Italy, but I've never been to Spain.", prompt: "Which country hasn't he been to?", options: ["Spain", "France", "Italy"], answer: "Spain" },
        { say: "My grandma has lived in Brno since 1990.", prompt: "Where does Grandma live now?", options: ["In Brno.", "In Prague.", "We don't know."], answer: "In Brno." },
        { say: "While I was walking the dog, it started to snow.", prompt: "What was she doing when it started to snow?", options: ["Walking the dog.", "Skiing.", "Making a snowman."], answer: "Walking the dog." },
        { say: "At half past seven yesterday evening Dad was cooking and Mum was reading.", prompt: "What was Dad doing at 7:30?", options: ["Cooking.", "Reading.", "Sleeping."], answer: "Cooking." }
      ]
    },
    {
      id: "reading",
      title: "Reading: A bad day for Sam",
      icon: "📖",
      type: "choice",
      instructions: "Read the text and answer the questions.",
      passage:
        "Last Saturday was a bad day for Sam. He woke up late because his alarm clock didn't ring. He was eating his breakfast very fast when his mum called, 'Hurry up! The bus is leaving at quarter past nine!'\n\n" +
        "Sam ran to the bus stop, but he didn't catch the bus. There were too many people on the pavement and he couldn't run fast. While he was waiting for the next bus, it started to rain. He didn't have an umbrella!\n\n" +
        "Finally he arrived at the football stadium. His team was playing an important match, but Sam was too late to play. 'We haven't got enough players,' said the coach. 'We've lost two matches this month, and now we're going to lose another one!'\n\n" +
        "But in the second half, Sam played and scored two goals. His team won 3–2. 'I've never had a day like this,' Sam laughed. 'It started very badly, but it finished really well!'",
      items: [
        { prompt: "Why did Sam wake up late?", options: ["His alarm clock didn't ring.", "He was ill.", "He went to bed late."], answer: "His alarm clock didn't ring." },
        { prompt: "What was Sam doing when his mum called?", options: ["Eating his breakfast.", "Sleeping.", "Waiting for the bus."], answer: "Eating his breakfast." },
        { prompt: "What time was the bus leaving?", options: ["At 9:15.", "At 9:45.", "At 8:15."], answer: "At 9:15." },
        { prompt: "Why couldn't Sam run fast?", options: ["There were too many people.", "His bag was too heavy.", "He hurt his leg."], answer: "There were too many people." },
        { prompt: "What happened while he was waiting for the next bus?", options: ["It started to rain.", "He lost his ball.", "He met the coach."], answer: "It started to rain." },
        { prompt: "How many matches has the team lost this month?", options: ["two", "three", "none"], answer: "two" },
        { prompt: "What did Sam do in the second half?", options: ["He scored two goals.", "He went home.", "He watched the match."], answer: "He scored two goals." }
      ]
    }
  ]
});

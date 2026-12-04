// PET mini-test 1 (about 15 minutes): Reading Parts 1, 5, 6 and Listening Parts 1, 2.
// New items, not repeated from the daily drills. For the exam about 72 % is needed in Reading and Listening.
School.register({
  id: "5-anglictina-pet-mini-test-1",
  sections: [
    {
      id: "reading-1",
      title: "Reading Part 1 – signs and messages",
      icon: "🪧",
      type: "choice",
      instructions: "Read the text. What does it say? Choose the correct answer.",
      items: [
        {
          prompt: "🏊 SPORTS CENTRE: “The pool will close at 6 p.m. on Friday for a school competition. The gym will stay open until 9 p.m.”",
          options: ["You can't swim on Friday evening.", "The gym closes early on Friday.", "Only school students can use the gym on Friday."], answer: "You can't swim on Friday evening.",
          explanation: "V pátek zavírá v 18.00 bazén, posilovna je otevřená normálně do 21.00."
        },
        {
          prompt: "💬 Text from Ella: “Can you bring my blue jumper to school tomorrow? I left it at your house on Saturday.”",
          options: ["Ella wants to borrow a jumper.", "Ella wants her own jumper back.", "Ella will visit on Saturday to get her jumper."], answer: "Ella wants her own jumper back.",
          explanation: "„My blue jumper… I left it at your house“ = je to její svetr a chce ho zpátky."
        },
        {
          prompt: "📌 CLASSROOM DOOR: “Class 5B – the science test has moved from Tuesday to Thursday. Revise chapters 3 and 4.”",
          options: ["The test will be later than planned.", "The test is about chapters 1 to 4.", "There is no science test this week."], answer: "The test will be later than planned.",
          explanation: "Z úterý na čtvrtek = později. Opakovat se mají kapitoly 3 a 4."
        },
        {
          prompt: "🎟️ THEATRE: “Tickets bought online cannot be changed or returned.”",
          options: ["You can only buy tickets online.", "If you buy online, you can't change your ticket.", "Tickets bought at the theatre are cheaper."], answer: "If you buy online, you can't change your ticket.",
          explanation: "Lístek z internetu nejde vyměnit ani vrátit. Kde jsou lístky levnější, cedule neříká."
        }
      ]
    },
    {
      id: "reading-5",
      title: "Reading Part 5 – choose the word",
      icon: "📰",
      type: "choice",
      instructions: "Read the text. Choose the word that fits each gap.",
      ordered: true,
      passage:
        "Our class newspaper\n\n" +
        "This year, my friends and I decided to (1) ______ up a class newspaper. Every month we (2) ______ interviews with teachers and write about school events. " +
        "At first, it was hard to (3) ______ enough stories, but now everyone sends us ideas. Our teacher helps us (4) ______ our mistakes before we print it. " +
        "Last month we (5) ______ a prize in a competition for school newspapers! We are all very (6) ______ of our work.",
      items: [
        { prompt: "Newspaper (1): we decided to ___ up a class newspaper.", options: ["set", "put", "take", "make"], answer: "set", explanation: "set up = založit." },
        { prompt: "Newspaper (2): Every month we ___ interviews with teachers.", options: ["do", "make", "take", "give"], answer: "do", explanation: "do an interview = dělat rozhovor (jako novinář). Give an interview = poskytnout rozhovor." },
        { prompt: "Newspaper (3): it was hard to ___ enough stories.", options: ["find", "look", "search", "meet"], answer: "find", explanation: "find stories. Look a search by potřebovaly for." },
        { prompt: "Newspaper (4): Our teacher helps us ___ our mistakes.", options: ["correct", "repair", "mend", "cure"], answer: "correct", explanation: "correct mistakes = opravit chyby. Repair a mend = opravit rozbitou věc." },
        { prompt: "Newspaper (5): Last month we ___ a prize.", options: ["won", "beat", "earned", "gained"], answer: "won", explanation: "win a prize = vyhrát cenu." },
        { prompt: "Newspaper (6): We are all very ___ of our work.", options: ["proud", "pleased", "happy", "glad"], answer: "proud", explanation: "proud of = hrdý na. Pleased, happy a glad mají with / about." }
      ]
    },
    {
      id: "reading-6",
      title: "Reading Part 6 – write one word",
      icon: "✏️",
      type: "write",
      instructions: "Read the email. Write ONE word for each gap.",
      ordered: true,
      passage:
        "Hi Sara,\n\n" +
        "I had a great weekend! On Saturday I went to my cousin's house, (1) ______ is near the river. We went fishing, (2) ______ we didn't catch anything! " +
        "On Sunday I visited my grandma. She has lived in the same village (3) ______ fifty years. She told me stories about (4) ______ life was like when she was young. " +
        "She didn't have a TV, so she used (5) ______ read a lot. What did you do? Write soon!\n\n" +
        "(6) ______ wishes,\nTom",
      items: [
        { prompt: "Tom (1): my cousin's house, ___ is near the river.", answer: "which", explanation: "which u věcí. Za čárkou nejde that." },
        { prompt: "Tom (2): We went fishing, ___ we didn't catch anything!", answer: "but", accept: ["although", "though"], explanation: "but = ale (opak toho, co čekáš)." },
        { prompt: "Tom (3): She has lived in the same village ___ fifty years.", answer: "for", explanation: "for + délka: for fifty years." },
        { prompt: "Tom (4): stories about ___ life was like when she was young.", answer: "what", explanation: "what… was like = jaký byl. Ne how… was like." },
        { prompt: "Tom (5): she used ___ read a lot.", answer: "to", explanation: "used to + sloveso = dřív to dělala." },
        { prompt: "Tom (6): ___ wishes, Tom", answer: "Best", explanation: "Best wishes = Se srdečným pozdravem. Typický konec e-mailu." }
      ]
    },
    {
      id: "listening-1",
      title: "Listening Part 1 – pictures",
      icon: "🎧",
      type: "choice",
      instructions: "Listen twice. Then choose the correct picture.",
      items: [
        {
          say: "Are you cycling to school tomorrow? — I can't, my bike's got a flat tyre. Dad usually drives me, but he's away this week. So I'll get the bus.",
          prompt: "How will the girl get to school tomorrow?", options: ["🚲", "🚗", "🚌"], answer: "🚌",
          explanation: "Kolo má píchlé, táta je pryč – pojede autobusem."
        },
        {
          say: "Let's meet at two o'clock. — I've got a piano lesson until half past two. — OK, what about three o'clock, then? — Perfect.",
          prompt: "What time will the friends meet?", options: ["2.00", "2.30", "3.00"], answer: "3.00",
          explanation: "Ve dvě nemůže, do půl třetí má klavír. Domluví se na třetí."
        },
        {
          say: "What are you going to wear to the party? My red dress? — It's too cold for a dress. Wear your jeans and your new jumper. — Good idea. And I'll take my coat too.",
          prompt: "What will the girl NOT wear to the party?", options: ["👗", "👖", "🧥"], answer: "👗",
          explanation: "Na šaty je moc zima. Vezme si džíny, svetr a kabát."
        }
      ]
    },
    {
      id: "listening-2",
      title: "Listening Part 2 – two friends",
      icon: "💬",
      type: "choice",
      instructions: "Listen twice. Then choose the correct answer.",
      items: [
        {
          say: "Do you like Ms Hart, Josh? — Her lessons are fun. — Yes, and she explains things really clearly. — Hmm, I'm not so sure about that. But she gives us too much homework. — That's true. Far too much!",
          prompt: "Two friends are talking about a new teacher. They agree that she…",
          options: ["explains things clearly.", "gives too much homework.", "is very strict."], answer: "gives too much homework.",
          explanation: "S vysvětlováním Josh nesouhlasí. Na moc úkolů řeknou oba „That's true“."
        },
        {
          say: "How did the bike race go, Adam? — I didn't win. I came fifth. But last year I was twentieth, so I was really pleased with myself!",
          prompt: "A boy is talking about a bike race. How did he feel at the end?",
          options: ["sad that he didn't win", "proud that he did better", "angry with the winner"], answer: "proud that he did better",
          explanation: "Loni 20., letos 5. – „pleased with myself“ = má radost ze zlepšení."
        },
        {
          say: "What was the best thing at the science museum, Kate? — The dinosaur room was cool, and the shop was fun. But the best bit was the space show. I felt like I was flying to the moon!",
          prompt: "A girl is talking about a museum. What did she like most?",
          options: ["the dinosaur room", "the shop", "the space show"], answer: "the space show",
          explanation: "„The best bit was the space show.“"
        }
      ]
    }
  ]
});

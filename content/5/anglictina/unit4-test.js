// Test: Unit 4 "Time of our lives" – mostly past continuous (was / were + -ing, while / when),
// plus telling the time, present perfect with since / for, unit vocabulary and the unit's reading texts.
School.register({
  id: "5-anglictina-unit4-test",
  sections: [
    {
      id: "was-were",
      title: "Past continuous – was or were?",
      icon: "✅",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "I ___ studying for an exam.", options: ["was", "were", "am"], answer: "was", explanation: "I → was." },
        { prompt: "We ___ travelling happily down the motorway.", options: ["were", "was", "are"], answer: "were", explanation: "we → were." },
        { prompt: "Dad ___ repairing the tyre.", options: ["was", "were", "is"], answer: "was", explanation: "he → was." },
        { prompt: "Jim and Jenny ___ studying for an exam.", options: ["were", "was", "is"], answer: "were", explanation: "they → were." },
        { prompt: "Everyone ___ singing on the bus.", options: ["was", "were", "are"], answer: "was", explanation: "everyone → was." },
        { prompt: "You ___ hopping when you fell over.", options: ["were", "was", "are"], answer: "were", explanation: "you → were." },
        { prompt: "My sister ___ watching cartoons.", options: ["was", "were", "did"], answer: "was", explanation: "she → was." },
        { prompt: "The children ___ playing in the garden.", options: ["were", "was", "is"], answer: "were", explanation: "the children = they → were." },
        { prompt: "It ___ raining when we left.", options: ["was", "were", "did"], answer: "was", explanation: "it → was." },
        { prompt: "Ben ___ driving fast. He was driving slowly.", options: ["wasn't", "weren't", "didn't"], answer: "wasn't", explanation: "he → wasn't." },
        { prompt: "We were lucky we ___ going too fast.", options: ["weren't", "wasn't", "didn't"], answer: "weren't", explanation: "we → weren't." },
        { prompt: "I ___ sleeping. I was reading.", options: ["wasn't", "weren't", "didn't"], answer: "wasn't", explanation: "I → wasn't." }
      ]
    },
    {
      id: "ing-form",
      title: "Past continuous – write the -ing form",
      icon: "✏️",
      type: "write",
      instructions: "Write the verb in brackets with -ing.",
      pick: "auto",
      items: [
        { prompt: "We were ___ along the path. (drive)", answer: "driving", explanation: "drive → driving (bez -e)." },
        { prompt: "Mum was ___ her violin. (play)", answer: "playing", explanation: "play → playing." },
        { prompt: "They were ___ in the sea. (swim)", answer: "swimming", explanation: "swim → swimming (mm)." },
        { prompt: "I was ___ hot and angry. (get)", answer: "getting", explanation: "get → getting (tt)." },
        { prompt: "We were ___ for an exam. (study)", answer: "studying", explanation: "study → studying." },
        { prompt: "We were ___ happily down the motorway. (travel)", answer: "travelling", accept: ["traveling"], explanation: "travel → travelling (britsky ll)." },
        { prompt: "Everyone was ___. (sing)", answer: "singing", explanation: "sing → singing." },
        { prompt: "I was ___ my bike. (clean)", answer: "cleaning", explanation: "clean → cleaning." },
        { prompt: "He was ___ on the sofa. (sit)", answer: "sitting", explanation: "sit → sitting (tt)." },
        { prompt: "We were ___ for the bus. (wait)", answer: "waiting", explanation: "wait → waiting." }
      ]
    },
    {
      id: "questions",
      title: "Questions and short answers",
      icon: "❓",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "___ you driving fast, Ben?", options: ["Were", "Was", "Did"], answer: "Were", explanation: "Were you + -ing?" },
        { prompt: "What ___ you doing at twenty-five to eight?", options: ["were", "was", "did"], answer: "were", explanation: "What were you doing?" },
        { prompt: "What ___ your mum doing yesterday evening?", options: ["was", "were", "did"], answer: "was", explanation: "your mum = she → was." },
        { prompt: "Was Dad repairing the tyre? – Yes, he ___.", options: ["was", "did", "were"], answer: "was", explanation: "Short answer: Yes, he was." },
        { prompt: "Were you studying? – No, we ___.", options: ["weren't", "wasn't", "didn't"], answer: "weren't", explanation: "we → weren't." },
        { prompt: "Was Mum playing the guitar? – No, she ___. She was playing the violin.", options: ["wasn't", "weren't", "didn't"], answer: "wasn't", explanation: "she → wasn't." },
        { prompt: "Which question is correct?", options: ["What were you doing?", "What you were doing?", "What did you doing?"], answer: "What were you doing?", explanation: "Otázka: What + were + you + -ing?" },
        { prompt: "she / sleep: which question is correct?", options: ["Was she sleeping?", "Did she sleeping?", "Was she sleep?"], answer: "Was she sleeping?", explanation: "Was + she + -ing?" },
        { prompt: "What were you doing at 7 a.m.? – I ___ dressed.", options: ["was getting", "were getting", "got getting"], answer: "was getting", explanation: "I was getting dressed." }
      ]
    },
    {
      id: "while-when",
      title: "Past continuous × past simple, while / when",
      icon: "⏳",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "___ I was cleaning my bike, my sister was watching TV.", options: ["While", "Who", "Why"], answer: "While", explanation: "while + dlouhý děj." },
        { prompt: "I was getting hot ___ Mum came out.", options: ["when", "while", "who"], answer: "when", explanation: "when + krátký děj." },
        { prompt: "I drank the juice ___ I was repairing the tyre.", options: ["while", "who", "why"], answer: "while", explanation: "while + was repairing." },
        { prompt: "Dad was repairing the tyre when a bus ___.", options: ["arrived", "was arriving", "arrives"], answer: "arrived", explanation: "Krátký děj → past simple." },
        { prompt: "We were driving along the path when we ___ a hole.", options: ["hit", "were hit", "hitting"], answer: "hit", explanation: "hit – hit – hit (past simple)." },
        { prompt: "We ___ down the motorway when Dad saw a path.", options: ["were travelling", "travelled", "are travelling"], answer: "were travelling", explanation: "Dlouhý děj → past continuous." },
        { prompt: "We were getting on our bikes when my sister ___ out.", options: ["came", "come", "comes"], answer: "came", explanation: "come – came." },
        { prompt: "Last weekend Mum ___ us to repair our bikes.", options: ["asked", "asking", "ask"], answer: "asked", explanation: "Ukončený děj → past simple." },
        { prompt: "My sister was ___ cartoons on TV.", options: ["watching", "watched", "watches"], answer: "watching", explanation: "was + -ing." },
        { prompt: "I ___ my leg when I was playing football.", options: ["hurt", "was hurting", "hurting"], answer: "hurt", explanation: "Krátký děj (přerušení) → past simple." },
        { prompt: "While Mum ___ dinner, Dad was reading.", options: ["was cooking", "cooked", "were cooking"], answer: "was cooking", explanation: "while + was + -ing." },
        { prompt: "Which sentence is correct?", options: ["I was sleeping when the phone rang.", "I slept when the phone was ringing.", "I was sleep when the phone rang."], answer: "I was sleeping when the phone rang.", explanation: "Dlouhý děj (was sleeping) přerušil krátký (rang)." }
      ]
    },
    {
      id: "time",
      title: "Telling the time",
      icon: "🕒",
      type: "choice",
      instructions: "Choose the correct time.",
      pick: "auto",
      items: [
        { prompt: "2:05", options: ["five past two", "five to two", "two past five"], answer: "five past two" },
        { prompt: "2:15", options: ["quarter past two", "quarter to two", "half past two"], answer: "quarter past two" },
        { prompt: "2:25", options: ["twenty-five past two", "twenty-five to two", "twenty-five to three"], answer: "twenty-five past two" },
        { prompt: "2:40", options: ["twenty to three", "twenty past three", "forty to three"], answer: "twenty to three" },
        { prompt: "2:45", options: ["quarter to three", "quarter past three", "quarter to two"], answer: "quarter to three" },
        { prompt: "2:55", options: ["five to three", "five past three", "five to two"], answer: "five to three" },
        { prompt: "8:30", options: ["half past eight", "half past nine", "half to nine"], answer: "half past eight", explanation: "Česky půl deváté!" },
        { prompt: "7:35", options: ["twenty-five to eight", "twenty-five past seven", "thirty-five to eight"], answer: "twenty-five to eight" },
        { prompt: "First bus 7 a.m. – when is it?", options: ["in the morning", "in the evening", "at night"], answer: "in the morning", explanation: "a.m. = dopoledne." }
      ]
    },
    {
      id: "since-for",
      title: "Present perfect with since / for",
      icon: "⏱️",
      type: "choice",
      instructions: "Choose the correct answer.",
      pick: "auto",
      items: [
        { prompt: "We've been here ___ five past four.", options: ["since", "for", "ago"], answer: "since", explanation: "Bod v čase → since." },
        { prompt: "We've been here ___ a quarter of an hour.", options: ["for", "since", "ago"], answer: "for", explanation: "Délka → for." },
        { prompt: "I've been at this school ___ four years.", options: ["for", "since", "from"], answer: "for" },
        { prompt: "I've been at this school ___ I was five.", options: ["since", "for", "from"], answer: "since" },
        { prompt: "She's had her dog ___ Christmas.", options: ["since", "for", "ago"], answer: "since" },
        { prompt: "They've lived in Prague ___ ten years.", options: ["for", "since", "ago"], answer: "for" },
        { prompt: "How long ___ you studied English?", options: ["have", "has", "did"], answer: "have", explanation: "How long have you …?" },
        { prompt: "How long ___ your sister known your teacher?", options: ["has", "have", "is"], answer: "has", explanation: "she → has." },
        { prompt: "Which sentence is correct?", options: ["I've lived here for two years.", "I live here for two years.", "I've lived here since two years."], answer: "I've lived here for two years.", explanation: "Trvá dodnes → present perfect + for." }
      ]
    },
    {
      id: "how-long-write",
      title: "Write the question",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["How", "long", "have", "you", "been", "at", "this", "school?"], answer: "How long have you been at this school?" },
        { words: ["How", "long", "have", "you", "lived", "here?"], answer: "How long have you lived here?" },
        { words: ["What", "were", "you", "doing", "at", "eight", "o'clock?"], answer: "What were you doing at eight o'clock?" },
        { words: ["While", "we", "were", "travelling,", "everyone", "was", "singing."], answer: "While we were travelling, everyone was singing." }
      ]
    },
    {
      id: "vocabulary",
      title: "Vocabulary",
      icon: "📚",
      type: "choice",
      instructions: "Choose the correct word.",
      pick: "auto",
      items: [
        { prompt: "Your room is a mess! Please ___ it.", options: ["tidy", "fetch", "send"], answer: "tidy", explanation: "tidy = uklidit." },
        { prompt: "The tyre burst. Dad has to ___ it.", options: ["repair", "meet", "tidy"], answer: "repair", explanation: "repair = opravit." },
        { prompt: "Can you ___ my cat while I'm on holiday?", options: ["look after", "make sure", "send"], answer: "look after", explanation: "look after = starat se o." },
        { prompt: "Marc, ___ a new tyre, please.", options: ["fetch", "tidy", "meet"], answer: "fetch", explanation: "fetch = dojít pro, přinést." },
        { prompt: "I'll ___ you a message on my phone.", options: ["send", "fetch", "repair"], answer: "send", explanation: "send = poslat." },
        { prompt: "Can you ___ Grandma at the station?", options: ["meet", "tidy", "repair"], answer: "meet", explanation: "meet = vyzvednout, potkat." },
        { prompt: "___ that all the doors are closed.", options: ["Make sure", "Look after", "Fetch"], answer: "Make sure", explanation: "make sure = ujistit se." },
        { prompt: "The line that goes round the middle of Earth is the ___.", options: ["equator", "meridian", "motorway"], answer: "equator", explanation: "equator = rovník." },
        { prompt: "Lines of ___ go up and down, like pieces of an orange.", options: ["longitude", "latitude", "equator"], answer: "longitude", explanation: "longitude = zeměpisná délka (poledníky)." },
        { prompt: "We hit a hole and the ___ burst.", options: ["tyre", "path", "exam"], answer: "tyre", explanation: "tyre = pneumatika." }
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
        { say: "I was doing my homework when my friend phoned me.", prompt: "What was the boy doing?", options: ["His homework.", "Phoning a friend.", "Watching TV."], answer: "His homework." },
        { say: "While Dad was cooking dinner, Mum was reading a book.", prompt: "What was Mum doing?", options: ["Reading.", "Cooking.", "Sleeping."], answer: "Reading." },
        { say: "We were waiting for the bus at quarter past two, but it didn't come.", prompt: "What time were they waiting?", options: ["2:15", "2:45", "3:15"], answer: "2:15" },
        { say: "The bus left at ten to three. We arrived at five to three. We were late!", prompt: "When did the bus leave?", options: ["2:50", "3:10", "2:55"], answer: "2:50" },
        { say: "I've lived in this town since I was six. I'm eleven now.", prompt: "How long has she lived in the town?", options: ["For five years.", "For six years.", "For eleven years."], answer: "For five years." },
        { say: "I was riding my bike when I fell off and hurt my arm.", prompt: "What happened?", options: ["He hurt his arm.", "He lost his bike.", "He repaired his bike."], answer: "He hurt his arm." },
        { say: "At eight o'clock yesterday evening my brother and I were watching a film.", prompt: "What were they doing at eight?", options: ["Watching a film.", "Doing homework.", "Having dinner."], answer: "Watching a film." },
        { say: "Can you fetch the keys from the car, please? And make sure you close the door.", prompt: "What does she want?", options: ["The keys from the car.", "A new car.", "A phone."], answer: "The keys from the car." }
      ]
    },
    {
      id: "reading-diversicus",
      title: "Reading: Diversicus in Colombia",
      icon: "🚌",
      type: "choice",
      instructions: "Read the story and answer the questions.",
      passage:
        "Rose: Hello! Where have you been?\n" +
        "Mum: It's a long story. We were driving along the road when we had a problem.\n" +
        "Jim: The road? We were driving along a path in the jungle, Dad!\n" +
        "Jenny: We had lots of time. We were travelling happily down the motorway when Dad saw a path to the jungle.\n" +
        "Mum: Ben thought we had enough time to drive through the jungle. While we were driving along the path, we hit a hole … and then the tyre burst.\n" +
        "Rose: Were you driving fast, Ben?\n" +
        "Mum: No, he wasn't. He was driving slowly and carefully.\n" +
        "Jim: Dad was repairing the tyre when a bus arrived. In the middle of the jungle! While we were travelling, everyone was singing … and Mum was playing her violin.\n" +
        "Jenny: And we were studying for an exam!\n" +
        "Rose: Marc, fetch a new tyre and go with Ben to get their home from the jungle, please.",
      items: [
        { prompt: "Where were they driving when they had the problem?", options: ["On a path in the jungle.", "On the motorway.", "In the city."], answer: "On a path in the jungle." },
        { prompt: "What happened to the tyre?", options: ["It burst.", "It got lost.", "It was too small."], answer: "It burst." },
        { prompt: "How was Ben driving?", options: ["Slowly and carefully.", "Very fast.", "Badly."], answer: "Slowly and carefully." },
        { prompt: "What was Dad doing when the bus arrived?", options: ["Repairing the tyre.", "Playing the violin.", "Studying."], answer: "Repairing the tyre." },
        { prompt: "What was Mum doing on the bus?", options: ["Playing her violin.", "Singing.", "Sleeping."], answer: "Playing her violin." },
        { prompt: "What were Jim and Jenny doing?", options: ["Studying for an exam.", "Driving the bus.", "Playing chess."], answer: "Studying for an exam." },
        { prompt: "What does Rose ask Marc to fetch?", options: ["A new tyre.", "A new bus.", "Some lunch."], answer: "A new tyre." }
      ]
    },
    {
      id: "reading-mother-mountain",
      title: "Reading: The Legend of Mother Mountain",
      icon: "🌳",
      type: "choice",
      instructions: "Read the text and answer the questions.",
      passage:
        "Somewhere deep in the rainforests and mountains of Colombia there's a very special woman. You may never see her, but she's there all the same. She wears a dress made of leaves. She's got no shoes on her feet and she has a ring of wild flowers on her head. Her name is Mother Mountain. Her job is to look after nature and the environment, and to make sure that no-one harms it.\n\n" +
        "One day a man came to the forest to cut down some trees. As he was swinging his axe at a tree, Mother Mountain suddenly appeared from nowhere and caught his axe in her strong hands. 'Why have you come into the rainforest?' she asked. 'To cut wood to burn for our fires,' the man said. 'You can't cut down my trees,' Mother Mountain said. Immediately the man fell to the ground in a deep sleep.\n\n" +
        "A few minutes later, another man came into the forest. He saw a bear. As he was getting ready to catch it with a net, Mother Mountain caught the net in her strong hands. 'To get meat for my children to eat,' the man said. 'You can't kill my animals,' Mother Mountain said. The man fell to the ground in a deep sleep.\n\n" +
        "The two men slept for several hours. When they woke up, they didn't see Mother Mountain. They only saw how beautiful the forest and its animals were. They walked home together, promising never to cut down a tree or hurt an animal ever again.",
      items: [
        { prompt: "What is Mother Mountain's dress made of?", options: ["Leaves.", "Wild flowers and grass.", "Old wood."], answer: "Leaves." },
        { prompt: "What has she got on her head?", options: ["A ring of wild flowers.", "A big green hat.", "A crown of gold leaves."], answer: "A ring of wild flowers." },
        { prompt: "What is her job?", options: ["To look after nature.", "To cut down old trees.", "To catch animals for food."], answer: "To look after nature." },
        { prompt: "What was the first man doing when she appeared?", options: ["Swinging his axe at a tree.", "Getting ready to catch a bear.", "Sleeping."], answer: "Swinging his axe at a tree." },
        { prompt: "Why did the second man come into the forest?", options: ["To get meat for his children.", "To cut wood for his fire.", "To see Mother Mountain."], answer: "To get meat for his children." },
        { prompt: "What happened to both men?", options: ["They fell into a deep sleep.", "They ran home very quickly.", "They got lost."], answer: "They fell into a deep sleep." },
        { prompt: "What did the men promise?", options: ["Never to hurt the forest again.", "To come back with their children.", "To build a house."], answer: "Never to hurt the forest again." }
      ]
    },
    {
      id: "reading-time-zones",
      title: "Reading: Time zones",
      icon: "🌍",
      type: "choice",
      instructions: "Read the text and answer the questions.",
      passage:
        "As Earth turns in space, the sun shines on only part of the planet. When it's day where you live, it's night time on the other side of the world. It's a different time in other countries because the world has different time zones.\n\n" +
        "Lines of latitude go around Earth. They show us the distance from the equator, the line that goes round the middle. Lines of longitude go up and down, dividing Earth like pieces of an orange.\n\n" +
        "The Greenwich Meridian is a very important line of longitude which passes through London in the UK. The time on this line is Greenwich Mean Time (GMT). If you live to the east of the Greenwich Meridian, it's later than in London. If you live to the west, it's earlier. Large countries like the USA have three or more time zones, but most countries have one.",
      items: [
        { prompt: "Which lines go around Earth?", options: ["Lines of latitude.", "Lines of longitude.", "The Greenwich Meridian."], answer: "Lines of latitude." },
        { prompt: "Which city does the Greenwich Meridian pass through?", options: ["London", "New York", "Athens"], answer: "London" },
        { prompt: "New York is to the west of the Greenwich Meridian. So the time there is …", options: ["earlier than GMT.", "later than GMT.", "the same as GMT."], answer: "earlier than GMT." },
        { prompt: "Sydney is GMT + 10 hours. When it's 12 noon in London, in Sydney it's …", options: ["10 p.m.", "2 a.m.", "10 a.m."], answer: "10 p.m." },
        { prompt: "How many time zones do most countries have?", options: ["one", "three", "ten"], answer: "one" }
      ]
    }
  ]
});

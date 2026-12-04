// PET Writing: Part 1 email (answer four notes) and Part 2 story or article, about 100 words.
// Self-assessed: after writing, the model answer appears and the kid ticks the checklist –
// four criteria that follow the exam's four marks (Content, Communicative Achievement,
// Organisation, Language). Original tasks in the exam format.
School.register({
  id: "5-anglictina-pet-writing",
  sections: [
    {
      id: "email",
      title: "Writing Part 1 – email",
      icon: "📧",
      type: "essay",
      pick: 1,
      instructions: "Read the email and your notes. Write your answer in about 100 words. Write about ALL four notes.",
      checklist: [
        "Napsal/a jsem o všech čtyřech poznámkách.",
        "Mám pozdrav na začátku (Dear… / Hi…) a rozloučení na konci (Best wishes, …).",
        "Spojuji věty: and, but, because, so, when, also…",
        "Mám asi 100 slov a zkontroloval/a jsem slovesa (-s, -ed, will, going to) a pravopis."
      ],
      items: [
        {
          prompt: "Write an email to your English teacher, Mr Hill.",
          text:
            "From: Mr Hill\nSubject: Sports day\n\n" +
            "Dear students,\n\n" +
            "Next month we're having a sports day for the whole school! You can choose between football, swimming and running. Which would you like to do?\n\n" +
            "We'd also like to sell something on the day to raise money for new sports equipment.\n\n" +
            "Finally, we need some students to help on the day. Can you help?\n\n" +
            "Best wishes,\nMr Hill",
          notes: ["Great!", "Tell Mr Hill which sport", "Suggest what to sell", "Yes, because…"],
          model:
            "Dear Mr Hill,\n\n" +
            "Thank you for your email. A sports day is a great idea!\n\n" +
            "I'd like to do the swimming, because I go to the pool twice a week and I'm quite fast. I'm not very good at football.\n\n" +
            "I think we could sell cakes and lemonade. Lots of parents will come, and everyone gets hungry after sport. My friends and I can bake some chocolate cakes.\n\n" +
            "Yes, I can help on the day. I could put out the chairs or give water to the runners, because I enjoy helping.\n\n" +
            "Best wishes,\nKlara"
        },
        {
          prompt: "Write an email to your English friend, Sam.",
          text:
            "From: Sam\nSubject: Summer!\n\n" +
            "Hi!\n\n" +
            "Great news – my parents say I can visit you in the summer holidays! I can come in July or August. Which is better for you?\n\n" +
            "What can we do together in your town?\n\n" +
            "Should I bring anything special?\n\n" +
            "Write soon!\nSam",
          notes: ["Fantastic!", "Say which month and why", "Suggest…", "Tell Sam"],
          model:
            "Hi Sam,\n\n" +
            "That's fantastic news! I can't wait to see you.\n\n" +
            "August is better for me, because in July I'm going to a summer camp in the mountains. I'll be back on the first of August.\n\n" +
            "There are lots of things we can do here. We could go swimming in the lake or ride our bikes in the forest. There's also a great pizza restaurant near my house!\n\n" +
            "You don't need to bring much, but please bring a swimsuit and comfortable shoes. If it rains, we'll play board games, so bring your favourite one too.\n\n" +
            "See you soon,\nAdam"
        },
        {
          prompt: "Write an email to your cousin, Ella.",
          text:
            "From: Ella\nSubject: My party\n\n" +
            "Hi!\n\n" +
            "I'm having a birthday party next Saturday, and I'd love you to come! It's a fancy dress party – you can come as any animal. What will you be?\n\n" +
            "Can you help me choose a cake? Chocolate or fruit?\n\n" +
            "How will you get to my house?\n\n" +
            "See you soon,\nElla",
          notes: ["Yes!", "Tell Ella", "Say which and why", "Explain"],
          model:
            "Hi Ella,\n\n" +
            "Thanks for inviting me! Of course I'll come to your party.\n\n" +
            "I'm going to be a tiger. My mum is making me orange and black clothes, and I'll paint my face too. I hope I won't scare your little brother!\n\n" +
            "I think you should choose the chocolate cake, because everyone loves chocolate. Fruit cake is nice, but some children don't like it.\n\n" +
            "My dad will drive me to your house, because the bus doesn't go there on Saturdays. We'll arrive at about three o'clock.\n\n" +
            "Love,\nPetra"
        }
      ]
    },
    {
      id: "story",
      title: "Writing Part 2 – story",
      icon: "📚",
      type: "essay",
      pick: 1,
      instructions: "Write your story in about 100 words. Begin with the sentence you are given.",
      checklist: [
        "Začínám danou větou a píšu o stejných osobách (he / she, ne I).",
        "Příběh má začátek, prostředek a konec.",
        "Používám minulý čas a slova jako then, suddenly, after that, in the end.",
        "Mám asi 100 slov a aspoň jednu delší větu (when…, because…, who…)."
      ],
      items: [
        {
          prompt: "Your English teacher has asked you to write a story. Your story must begin with this sentence: When Anna opened the door, she couldn't believe her eyes.",
          model:
            "When Anna opened the door, she couldn't believe her eyes. There was a small brown dog on the doorstep, and it was holding her school bag in its mouth!\n\n" +
            "Anna had lost the bag in the park the day before. She had looked everywhere, but she couldn't find it. Her books, her pencil case and her phone were all inside.\n\n" +
            "The dog dropped the bag and wagged its tail. Anna gave it some water and a biscuit. Then she saw a name on its collar: Max.\n\n" +
            "In the end, Anna found Max's owner, who lived in the next street. Now Max visits Anna every weekend."
        },
        {
          prompt: "Your English teacher has asked you to write a story. Your story must begin with this sentence: Tom heard a strange noise coming from the garden.",
          model:
            "Tom heard a strange noise coming from the garden. It was late, and his parents were already asleep. He looked out of the window, but it was too dark to see anything.\n\n" +
            "Tom was scared, but he took a torch and went outside. The noise was coming from behind the old shed. Suddenly, two bright eyes looked at him from the grass.\n\n" +
            "It was a young owl! It had hurt its wing and it couldn't fly. Tom carefully put it in a box and woke his dad.\n\n" +
            "The next morning they took the owl to an animal centre. Two weeks later, it was flying again."
        }
      ]
    },
    {
      id: "article",
      title: "Writing Part 2 – article",
      icon: "📰",
      type: "essay",
      pick: 1,
      instructions: "Read the announcement and write your article in about 100 words. Answer ALL the questions.",
      checklist: [
        "Odpověděl/a jsem na všechny otázky z oznámení.",
        "Mám nadpis a mluvím na čtenáře (Have you ever…? I'm sure you'll love it!).",
        "Píšu důvody a příklady: because, for example, also, but.",
        "Mám asi 100 slov a zkontroloval/a jsem slovesa a pravopis."
      ],
      items: [
        {
          prompt: "You see this announcement in an English magazine for young people. Write your article.",
          text:
            "ARTICLES WANTED!\n\n" +
            "My favourite free-time activity\n\n" +
            "What do you like doing in your free time? Why do you enjoy it? Would you recommend it to other people?\n\n" +
            "The best articles will be in our next magazine!",
          model:
            "Why I love climbing\n\n" +
            "Have you ever tried climbing? It's my favourite free-time activity, and I go to the climbing wall in my town every Tuesday and Saturday.\n\n" +
            "I enjoy it because it's exciting and it makes me feel strong. Every time I reach the top of a difficult wall, I feel really proud. I've also made lots of new friends there.\n\n" +
            "I would definitely recommend climbing to other people. You don't need to be very strong when you start, and the instructors help beginners. It's also a great way to forget about school for a few hours.\n\n" +
            "Why don't you try it? I'm sure you'll love it!"
        },
        {
          prompt: "You see this announcement on an English website for students. Write your article.",
          text:
            "ARTICLES WANTED!\n\n" +
            "The best place in my town\n\n" +
            "What is the best place in your town? What can people do there? Why do you like it so much?\n\n" +
            "Send us your article and we'll put the best ones on our website.",
          model:
            "The old park by the river\n\n" +
            "In my opinion, the best place in my town is the old park by the river. It's only ten minutes from my house, so I go there almost every day.\n\n" +
            "There's a lot to do in the park. You can play football on the big field, feed the ducks or have a picnic under the trees. In summer there's also a small café that sells amazing ice cream.\n\n" +
            "I like it so much because it's quiet and green, and I can meet my friends there after school. If you ever visit my town, you should go there too!"
        }
      ]
    }
  ]
});

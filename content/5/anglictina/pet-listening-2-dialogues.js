// PET Listening Part 2: two friends talk; the question is about opinion, feeling or agreement.
// "They agree that…" needs BOTH speakers. Feelings are never named directly. Speech synthesis has
// one voice, so names and "—" mark the change of speaker and the feeling is in the words.
School.register({
  id: "5-anglictina-pet-listening-2-dialogues",
  sections: [
    {
      id: "dialogues",
      title: "Two friends talking",
      icon: "💬",
      type: "choice",
      instructions: "Listen twice. Then choose the correct answer.",
      pick: "auto",
      items: [
        {
          say: "Have you played the new space game, Ella? — Yes! The graphics are amazing. — Hmm, I've seen better graphics, Ella. But it's far too expensive, isn't it? — You're right, forty euros is too much. I had to save for months.",
          prompt: "Two friends are talking about a video game. They agree that…",
          options: ["the graphics are excellent.", "it costs too much.", "it is too difficult."], answer: "it costs too much.",
          explanation: "Grafika se líbí jen Elle. Na ceně se shodnou oba: „You're right, … too much.“"
        },
        {
          say: "How was the school trip to the castle, Mia? — Well, I thought it would be really boring. But actually, it was brilliant! The guide told us lots of funny stories. I'd love to go again.",
          prompt: "A girl is talking about a school trip. How did she feel about it?",
          options: ["She enjoyed it more than she expected.", "She was bored by the guide.", "She was disappointed with the castle."], answer: "She enjoyed it more than she expected.",
          explanation: "„I thought it would be boring. But actually, it was brilliant!“ = čekala nudu, ale bavilo ji to."
        },
        {
          say: "Did you like the film, Sophie? — The actors were great, and I loved the music. But it was far too long. I nearly fell asleep at the end!",
          prompt: "Two friends are talking about a film. The girl thinks the film…",
          options: ["was too long.", "had bad actors.", "had boring music."], answer: "was too long.",
          explanation: "Herci i hudba se jí líbili. „Far too long“ = moc dlouhý."
        },
        {
          say: "I really want to learn the guitar, but lessons are so expensive. — Why don't you watch some videos online first, Jack? That's how I started. If you still like it after a month, then pay for lessons.",
          prompt: "Two friends are talking about learning the guitar. The girl advises the boy to…",
          options: ["find a cheaper teacher.", "start by learning online.", "buy a better guitar before he starts."], answer: "start by learning online.",
          explanation: "„Why don't you watch some videos online first?“ = rada: začni s videi."
        },
        {
          say: "The new pasta at lunch is great. — It's OK, Leo. But I think the portions are too small now. — Yeah, you're right. I'm always hungry by two o'clock. — And the desserts are worse than before. — Really? I like them.",
          prompt: "Two friends are talking about school lunches. They agree that…",
          options: ["the pasta is great.", "the portions are too small.", "the desserts are worse."], answer: "the portions are too small.",
          explanation: "Na malých porcích se shodnou („Yeah, you're right“). Těstoviny a dezerty – každý si myslí něco jiného."
        },
        {
          say: "How was the match, Sam? — We lost, but that's OK. The other team was really good. What annoyed me was that the coach didn't let me play at all. I sat on the bench for ninety minutes!",
          prompt: "A boy is talking about a football match. Why was he unhappy?",
          options: ["His team lost the match.", "He didn't get a chance to play.", "The players in the other team cheated."], answer: "He didn't get a chance to play.",
          explanation: "Prohra mu nevadí („that's OK“). „What annoyed me…“ = vadilo mu, že nehrál."
        },
        {
          say: "Have you met the new girl next door, Anna? — Yes. She seemed very shy at first. But when we started talking about horses, she couldn't stop! She's really friendly.",
          prompt: "A girl is talking about her new neighbour. What does she say about her?",
          options: ["She is too shy to talk.", "She has got a horse.", "She is nicer than she first seemed."], answer: "She is nicer than she first seemed.",
          explanation: "Nejdřív vypadala stydlivě, ale je moc milá. O koních si jen povídaly – to, že nějakého má, nezaznělo."
        },
        {
          say: "Shall we go cycling on Saturday, Max? — It's supposed to rain. What about the cinema? — We went last week. Let's go to the climbing centre – it's indoors. — Good idea!",
          prompt: "Two friends are making plans for Saturday. What will they do?",
          options: ["go cycling", "see a film at the cinema", "go climbing"], answer: "go climbing",
          explanation: "Na kolo prší, v kině byli minulý týden. Na lezeckou stěnu řeknou oba „Good idea!“"
        },
        {
          say: "Was your holiday good, Tom? — The hotel wasn't great, and it rained twice. But the beach was the best I've ever seen. I'm already saving my pocket money so we can go back next year.",
          prompt: "A boy is talking about his holiday. How does he feel about it now?",
          options: ["He hopes to go there again.", "He never wants to go back.", "He's worried about the weather next time."], answer: "He hopes to go there again.",
          explanation: "„I'm already saving… so we can go back“ = chce se tam vrátit."
        },
        {
          say: "Have you finished the book for English, Ben? — Yes. The story was exciting, but there were so many difficult words that I had to use a dictionary all the time. — Really? I found it quite easy. — Lucky you!",
          prompt: "Two friends are talking about a book. The boy thinks the book…",
          options: ["was hard to understand.", "had a story that wasn't exciting.", "was too short."], answer: "was hard to understand.",
          explanation: "Příběh byl napínavý, ale musel pořád hledat ve slovníku – bylo to pro něj těžké."
        },
        {
          say: "Why did you get a new phone, Lucy? Was the old one broken? — No, it worked fine, and I don't really care about the camera. But the battery only lasted about two hours, so I couldn't use it all day.",
          prompt: "A girl is talking about her new phone. Why did she buy it?",
          options: ["Her old phone was broken.", "She wanted a better camera.", "The old battery didn't last long."], answer: "The old battery didn't last long.",
          explanation: "Starý telefon fungoval, na foťáku jí nezáleží. Baterie vydržela jen dvě hodiny."
        },
        {
          say: "The singer was fantastic, wasn't she, Emma? — Yes, she was amazing! Shame about the sound, though. It was much too loud. — Was it? I didn't mind. And the tickets were cheap. — Cheap? Thirty euros isn't cheap!",
          prompt: "Two friends are talking about a concert. They agree that…",
          options: ["the singer was excellent.", "the sound was too loud.", "the tickets were cheaper than usual."], answer: "the singer was excellent.",
          explanation: "Zpěvačka se líbí oběma. Hlasitost vadí jen jedné, levné lístky si myslí jen druhá."
        }
      ]
    }
  ]
});

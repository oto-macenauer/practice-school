// PET grammar: comparatives and superlatives (bigger, the most exciting, better / the best),
// as … as, not as … as, and much / a bit + comparative.
School.register({
  id: "5-anglictina-pet-grammar-comparisons",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Porovnávání – <i>bigger, the biggest, as big as</i></h2>" +
        "<p>V PET Speaking porovnáváš obrázky a možnosti („This one is <b>cheaper</b>, but that one is <b>more interesting</b>“), v Reading 6 se často doplňuje <b>than</b>, <b>most</b> nebo <b>as</b>.</p>"
    },
    {
      type: "table",
      head: ["Přídavné jméno", "2. stupeň (než)", "3. stupeň (nej-)"],
      rows: [
        ["krátké: small, tall", "smaller, taller", "the smallest, the tallest"],
        ["končí na -e: nice, large", "nicer, larger", "the nicest, the largest"],
        ["souhláska po krátké samohlásce: big, hot", "bigger, hotter", "the biggest, the hottest"],
        ["končí na -y: happy, easy", "happier, easier", "the happiest, the easiest"],
        ["dlouhé: interesting, expensive", "more interesting", "the most interesting"],
        ["good / bad / far", "better / worse / further", "the best / the worst / the furthest"]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Další vazby:</b></p>" +
        "<ul>" +
        "<li><b>than</b> = než: <i>My brother is taller <b>than</b> me.</i> ⚠️ ne <s>taller as me</s>, ne <s>more taller</s>.</li>" +
        "<li><b>as … as</b> = stejně … jako: <i>She's <b>as</b> fast <b>as</b> her sister.</i></li>" +
        "<li><b>not as … as</b> = ne tak … jako: <i>The book is<b>n't as</b> good <b>as</b> the film.</i></li>" +
        "<li><b>much / a lot / a bit + 2. stupeň</b>: <i>much bigger</i> (mnohem větší), <i>a bit cheaper</i> (o trochu levnější).</li>" +
        "<li>3. stupeň má <b>the</b>: <i>the best day of my life</i>, <i>the most beautiful place in the world</i>.</li>" +
        "<li><b>one of the</b> + 3. stupeň + množné číslo: <i>one of the best <b>films</b></i>.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "📏",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "An elephant is ___ than a horse.", options: ["bigger", "more big", "biggest"], answer: "bigger", explanation: "big → bigger (zdvojené g)." },
        { prompt: "This is the ___ book I've ever read.", options: ["most interesting", "more interesting", "interestingest"], answer: "most interesting", explanation: "Dlouhé slovo, nej- → the most interesting." },
        { prompt: "My new school is ___ than my old one.", options: ["better", "gooder", "more good"], answer: "better", explanation: "good – better – the best." },
        { prompt: "Today is ___ day of the year!", options: ["the hottest", "the hotter", "hottest"], answer: "the hottest", explanation: "3. stupeň s the: the hottest." },
        { prompt: "Maths is ___ than English for me.", options: ["easier", "more easy", "easyer"], answer: "easier", explanation: "easy → easier (y → i)." },
        { prompt: "My sister is as tall ___ my mum.", options: ["as", "than", "like"], answer: "as", explanation: "as … as = stejně … jako." },
        { prompt: "The film wasn't ___ good as the book.", options: ["as", "so much", "than"], answer: "as", explanation: "not as … as." },
        { prompt: "A plane is much faster ___ a train.", options: ["than", "as", "that"], answer: "than", explanation: "2. stupeň + than." },
        { prompt: "That was the ___ meal I've ever had. It was terrible!", options: ["worst", "baddest", "worse"], answer: "worst", explanation: "bad – worse – the worst." },
        { prompt: "It's one of the most beautiful ___ in Europe.", options: ["cities", "city", "a city"], answer: "cities", explanation: "one of the + 3. stupeň + množné číslo." }
      ]
    },
    {
      id: "write",
      title: "Write the correct form",
      icon: "✏️",
      type: "write",
      instructions: "Write the correct form of the word in brackets.",
      pick: "auto",
      items: [
        { prompt: "My bag is ___ (heavy) than yours.", answer: "heavier", explanation: "heavy → heavier." },
        { prompt: "Mount Everest is the ___ (high) mountain in the world.", answer: "highest", explanation: "the highest." },
        { prompt: "This phone is ___ (expensive) than that one.", answer: "more expensive", explanation: "Dlouhé slovo → more expensive." },
        { prompt: "Who is the ___ (good) player in your team?", answer: "best", explanation: "good – better – the best." },
        { prompt: "Tom lives ___ (far) from school than me.", answer: "further", accept: ["farther"], explanation: "far – further – the furthest." },
        { prompt: "Today is ___ (cold) than yesterday.", answer: "colder", explanation: "cold → colder." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["My", "dog", "is", "smaller", "than", "your", "cat."], answer: "My dog is smaller than your cat." },
        { words: ["It", "was", "the", "best", "day", "of", "my", "life."], answer: "It was the best day of my life." },
        { words: ["I'm", "not", "as", "fast", "as", "my", "brother."], answer: "I'm not as fast as my brother." },
        { words: ["This", "game", "is", "much", "more", "exciting."], answer: "This game is much more exciting." }
      ]
    }
  ]
});

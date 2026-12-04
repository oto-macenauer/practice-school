// PET grammar: relative clauses – who, which, that, where, whose (the girl who…, the town where…).
School.register({
  id: "5-anglictina-pet-grammar-relative-clauses",
  lesson: [
    {
      type: "text",
      html:
        "<h2><i>who, which, that, where, whose</i> – který, kde, jehož</h2>" +
        "<p>Vztažná věta řekne víc o člověku, věci nebo místě: <i>The girl <b>who</b> lives next door is ten.</i> (Holka, která bydlí vedle…) " +
        "V PET Reading 6 (doplň jedno slovo) to bývá skoro v každém textu.</p>"
    },
    {
      type: "table",
      head: ["Slovo", "Pro", "Příklad"],
      rows: [
        ["who", "lidi", "My uncle, who is a pilot, flies to Japan."],
        ["which", "věci, zvířata", "The book which I'm reading is great."],
        ["that", "lidi i věci (ne za čárkou)", "The bike that I want is red."],
        ["where", "místa", "This is the café where we met."],
        ["whose", "čí / jehož", "That's the boy whose dog bit me."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>⚠️ Česky „který“ je pro lidi i věci. Anglicky <b>who</b> = lidé, <b>which</b> = věci. <s>The man which…</s> je chyba.</li>" +
        "<li>Když je vztažná věta mezi <b>čárkami</b> (jen přidává informaci), nepoužívej <b>that</b>: <i>My school, <b>which</b> is very old, …</i></li>" +
        "<li>Nezopakuj podmět: <i>The girl who lives here</i>, ne <s>The girl who she lives here</s>.</li>" +
        "<li><b>where</b> nahrazuje „in which / at which“: <i>the town <b>where</b> I was born</i>.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the word",
      icon: "🔗",
      type: "choice",
      instructions: "Choose the correct word.",
      pick: "auto",
      items: [
        { prompt: "The woman ___ teaches us maths is very funny.", options: ["who", "which", "where"], answer: "who", explanation: "Žena = člověk → who." },
        { prompt: "I've lost the watch ___ my grandad gave me.", options: ["which", "who", "where"], answer: "which", explanation: "Hodinky = věc → which (nebo that)." },
        { prompt: "This is the park ___ we play football.", options: ["where", "which", "who"], answer: "where", explanation: "Místo, kde něco děláme → where." },
        { prompt: "That's the girl ___ brother is in my class.", options: ["whose", "who", "which"], answer: "whose", explanation: "jejíž bratr → whose." },
        { prompt: "Prague, ___ is the capital, has many bridges.", options: ["which", "that", "where"], answer: "which", explanation: "Mezi čárkami nejde that → which." },
        { prompt: "Do you know anyone ___ speaks Chinese?", options: ["who", "which", "whose"], answer: "who", explanation: "anyone = člověk → who." },
        { prompt: "The hotel ___ we stayed had a big pool.", options: ["where", "which", "who"], answer: "where", explanation: "V hotelu jsme bydleli → where (= in which)." },
        { prompt: "Have you seen the film ___ everyone is talking about?", options: ["that", "who", "where"], answer: "that", explanation: "Film = věc → that / which." },
        { prompt: "My friend Petr, ___ lives in Ostrava, is visiting us.", options: ["who", "that", "which"], answer: "who", explanation: "Člověk a čárky → who (that za čárkou nejde)." },
        { prompt: "He's the singer ___ songs I love.", options: ["whose", "who", "which"], answer: "whose", explanation: "jehož písničky → whose." }
      ]
    },
    {
      id: "write",
      title: "Write one word",
      icon: "✏️",
      type: "write",
      instructions: "Write who, which, where or whose.",
      pick: "auto",
      items: [
        { prompt: "A baker is a person ___ makes bread.", answer: "who", accept: ["that"], explanation: "Člověk → who (nebo that)." },
        { prompt: "A library is a place ___ you can borrow books.", answer: "where", explanation: "Místo → where." },
        { prompt: "A fridge is a machine ___ keeps food cold.", answer: "which", accept: ["that"], explanation: "Věc → which (nebo that)." },
        { prompt: "That's the man ___ car was stolen.", answer: "whose", explanation: "jehož auto → whose." },
        { prompt: "The museum, ___ opened last year, is free on Sundays.", answer: "which", explanation: "Mezi čárkami → which." },
        { prompt: "Is this the shop ___ you bought your shoes?", answer: "where", explanation: "V obchodě jsi koupil → where." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["The", "boy", "who", "won", "is", "my", "brother."], answer: "The boy who won is my brother." },
        { words: ["This", "is", "the", "house", "where", "I", "grew", "up."], answer: "This is the house where I grew up." },
        { words: ["I", "like", "books", "which", "have", "happy", "endings."], answer: "I like books which have happy endings." },
        { words: ["She's", "the", "girl", "whose", "cat", "is", "black."], answer: "She's the girl whose cat is black." }
      ]
    }
  ]
});

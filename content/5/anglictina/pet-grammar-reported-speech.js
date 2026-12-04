// PET grammar: simple reported speech – say / tell / ask, tense back-shift, reported questions and commands.
School.register({
  id: "5-anglictina-pet-grammar-reported-speech",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Nepřímá řeč – <i>She said that…</i></h2>" +
        "<p>Když vyprávíme, co někdo řekl, čas se většinou posune <b>o krok do minulosti</b>. V PET to uvidíš v příbězích, v e-mailech („My teacher told us that…“) a v poslechu.</p>"
    },
    {
      type: "table",
      head: ["Řekl přímo", "Nepřímá řeč"],
      rows: [
        ["“I am tired.”", "She said (that) she was tired."],
        ["“I like pizza.”", "He said he liked pizza."],
        ["“We're watching TV.”", "They said they were watching TV."],
        ["“I will help you.”", "She said she would help me."],
        ["“I can swim.”", "He said he could swim."],
        ["“I've finished.”", "She said she had finished."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>say × tell × ask</b></p>" +
        "<ul>" +
        "<li><b>say</b> (something): <i>He <b>said</b> he was hungry.</i> – bez osoby.</li>" +
        "<li><b>tell</b> + <b>osoba</b>: <i>He <b>told me</b> he was hungry.</i> ⚠️ ne <s>He said me</s>, ne <s>He told that…</s></li>" +
        "<li><b>ask</b> = otázky a prosby: <i>She <b>asked me</b> where I lived.</i></li>" +
        "</ul>" +
        "<p><b>Otázky:</b> slovosled jako v oznamovací větě, bez <i>do / does / did</i>, bez otazníku:</p>" +
        "<ul>" +
        "<li>“Where do you live?” → She asked me <b>where I lived</b>.</li>" +
        "<li>“Are you ready?” → He asked <b>if</b> I was ready. (ano/ne otázka → if)</li>" +
        "</ul>" +
        "<p><b>Rozkazy a prosby:</b> tell / ask + osoba + <b>(not) to</b> + sloveso:</p>" +
        "<ul>" +
        "<li>“Sit down!” → The teacher told us <b>to sit</b> down.</li>" +
        "<li>“Please don't be late.” → Mum asked me <b>not to be</b> late.</li>" +
        "</ul>" +
        "<p>Mění se i zájmena a slova o čase: <i>I → he/she, my → his/her, today → that day, tomorrow → the next day</i>.</p>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "💬",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "“I'm hungry.” → Tom said he ___ hungry.", options: ["was", "is", "were"], answer: "was", explanation: "am / is → was." },
        { prompt: "“I like horses.” → Anna said she ___ horses.", options: ["liked", "likes", "like"], answer: "liked", explanation: "přítomný → minulý: like → liked." },
        { prompt: "“I'll call you.” → She said she ___ me.", options: ["would call", "will call", "calls"], answer: "would call", explanation: "will → would." },
        { prompt: "My friend ___ me that the film was great.", options: ["told", "said", "asked"], answer: "told", explanation: "tell + osoba (me)." },
        { prompt: "He ___ that he was going home.", options: ["said", "told", "asked"], answer: "said", explanation: "say bez osoby." },
        { prompt: "“Where do you live?” → She asked me where ___.", options: ["I lived", "did I live", "do I live"], answer: "I lived", explanation: "V nepřímé otázce slovosled jako v oznamovací větě, bez did." },
        { prompt: "“Are you ready?” → He asked ___ I was ready.", options: ["if", "that", "what"], answer: "if", explanation: "Otázka ano/ne → if." },
        { prompt: "“Close the door!” → Dad told me ___ the door.", options: ["to close", "close", "closing"], answer: "to close", explanation: "told me + to + sloveso." },
        { prompt: "“Don't run!” → The teacher told us ___.", options: ["not to run", "don't run", "to not running"], answer: "not to run", explanation: "Zákaz: not to + sloveso." },
        { prompt: "“I can play chess.” → Max said he ___ play chess.", options: ["could", "can", "cans"], answer: "could", explanation: "can → could." }
      ]
    },
    {
      id: "write",
      title: "Write the missing word",
      icon: "✏️",
      type: "write",
      instructions: "Write ONE word in the gap.",
      pick: "auto",
      items: [
        { prompt: "“I am cold.” → She said she ___ cold.", answer: "was", explanation: "am → was." },
        { prompt: "“We live in Brno.” → They said they ___ in Brno.", answer: "lived", explanation: "live → lived." },
        { prompt: "Mrs Brown ___ us to open our books.", answer: "told", accept: ["asked"], explanation: "told / asked + osoba + to." },
        { prompt: "“Do you like tea?” → He asked me ___ I liked tea.", answer: "if", accept: ["whether"], explanation: "Otázka ano/ne → if." },
        { prompt: "“What time is it?” → She asked me what time it ___.", answer: "was", explanation: "is → was, slovosled: it was." },
        { prompt: "“Please don't shout.” → Mum asked us ___ to shout.", answer: "not", explanation: "asked us not to…" }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["She", "told", "me", "she", "was", "tired."], answer: "She told me she was tired." },
        { words: ["He", "asked", "me", "where", "I", "lived."], answer: "He asked me where I lived." },
        { words: ["The", "teacher", "told", "us", "to", "be", "quiet."], answer: "The teacher told us to be quiet." },
        { words: ["Mum", "asked", "if", "I", "was", "hungry."], answer: "Mum asked if I was hungry." }
      ]
    }
  ]
});

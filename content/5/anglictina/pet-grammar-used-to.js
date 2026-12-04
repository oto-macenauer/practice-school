// PET grammar: used to – past habits and states that are no longer true (I used to have long hair).
School.register({
  id: "5-anglictina-pet-grammar-used-to",
  lesson: [
    {
      type: "text",
      html:
        "<h2><i>used to</i> – dřív (ale už ne)</h2>" +
        "<p><b>used to</b> + sloveso říká, co jsme <b>dřív dělali pravidelně</b> nebo jak to <b>dřív bylo</b> – a teď už to tak není.</p>" +
        "<ul>" +
        "<li><i>I <b>used to</b> be scared of dogs.</i> = Dřív jsem se bál psů (teď už ne).</li>" +
        "<li><i>We <b>used to</b> live in Prague.</i> = Dřív jsme bydleli v Praze.</li>" +
        "<li><i>My dad <b>used to</b> play the guitar.</i> = Táta dřív hrál na kytaru.</li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["", "Tvar", "Příklad"],
      rows: [
        ["kladná věta", "used to + sloveso", "She used to have long hair."],
        ["zápor", "didn't use to + sloveso", "I didn't use to like vegetables."],
        ["otázka", "Did … use to + sloveso?", "Did you use to watch cartoons?"],
        ["krátká odpověď", "Yes, I did. / No, I didn't.", "Did he use to swim? – Yes, he did."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>Stejný tvar pro všechny osoby: <i>I / she / they <b>used to</b></i> – žádné -s.</li>" +
        "<li>V záporu a otázce je <b>use</b> bez -d (jako po <i>did</i>): <i>didn't use to</i>, <i>Did you use to…?</i></li>" +
        "<li>Jen o <b>minulosti</b>. Pro přítomné zvyky použij přítomný čas a <i>usually</i>: <i>I usually walk to school.</i></li>" +
        "<li>Jednorázová věc → minulý čas, ne used to: <i>I went to Paris in 2023.</i></li>" +
        "<li>V PET Listening a Reading často zazní <i>„I used to…, but now…“</i> – správná odpověď je obvykle to, co platí <b>teď</b>.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "🕰️",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "I ___ be afraid of the dark, but now I'm not.", options: ["used to", "use to", "am used to"], answer: "used to", explanation: "Dřív ano, teď ne → used to." },
        { prompt: "My grandad ___ work on a farm.", options: ["used to", "uses to", "used"], answer: "used to", explanation: "Stejný tvar pro všechny osoby: used to + sloveso." },
        { prompt: "We ___ use to have a car.", options: ["didn't", "don't", "weren't"], answer: "didn't", explanation: "Zápor: didn't use to." },
        { prompt: "Did you ___ play with dolls?", options: ["use to", "used to", "using to"], answer: "use to", explanation: "Po did je use bez -d." },
        { prompt: "She used to ___ glasses, but now she wears contact lenses.", options: ["wear", "wearing", "wore"], answer: "wear", explanation: "used to + základní tvar slovesa." },
        { prompt: "Last summer I ___ to Croatia.", options: ["went", "used to go", "use to go"], answer: "went", explanation: "Jedna konkrétní cesta → minulý čas, ne used to." },
        { prompt: "I ___ walk to school. Now I take the bus.", options: ["used to", "usually", "use"], answer: "used to", explanation: "Dřív, teď už ne → used to." },
        { prompt: "Now I ___ get up at seven.", options: ["usually", "used to", "use to"], answer: "usually", explanation: "Přítomný zvyk → usually + přítomný čas." },
        { prompt: "“Did he use to live here?” “Yes, he ___.”", options: ["did", "used", "does"], answer: "did", explanation: "Krátká odpověď: Yes, he did." },
        { prompt: "There ___ be a cinema in our street, but it closed.", options: ["used to", "uses to", "was used to"], answer: "used to", explanation: "Dřív tam bylo kino → there used to be." }
      ]
    },
    {
      id: "listening",
      title: "Then and now",
      icon: "🎧",
      type: "choice",
      instructions: "Listen. What is true NOW?",
      items: [
        { say: "I used to play football every day, but now I prefer swimming.", prompt: "What does he do now?", options: ["He goes swimming.", "He plays football.", "He does both sports."], answer: "He goes swimming.", explanation: "„now I prefer swimming“." },
        { say: "My sister used to hate broccoli. These days she eats it with everything!", prompt: "How does his sister feel about broccoli now?", options: ["She hates it.", "She likes it.", "She has never tried it."], answer: "She likes it.", explanation: "„these days she eats it with everything“ = teď ho má ráda." },
        { say: "We used to live in a flat in the city. Two years ago we moved to a house in a village.", prompt: "Where does the family live now?", options: ["in a city flat", "in a village house", "in a city house"], answer: "in a village house", explanation: "Dřív byt ve městě, teď dům na vesnici." },
        { say: "I didn't use to like reading, but my new teacher gave me a great book, and now I read every night.", prompt: "What is true about the girl now?", options: ["She doesn't like reading.", "She reads every night.", "She only reads at school."], answer: "She reads every night.", explanation: "„now I read every night“." }
      ]
    },
    {
      id: "write",
      title: "Write used to",
      icon: "✏️",
      type: "write",
      instructions: "Write the correct form: used to / didn't use to / use to.",
      pick: "auto",
      items: [
        { prompt: "My mum ___ have a cat when she was a child.", answer: "used to", explanation: "Kladná věta → used to." },
        { prompt: "I ___ like spiders, but now I think they're interesting.", answer: "didn't use to", accept: ["did not use to"], explanation: "Zápor → didn't use to." },
        { prompt: "Did your parents ___ live in Ostrava?", answer: "use to", explanation: "Otázka s did → use to." },
        { prompt: "There ___ be a lake here. Now there are houses.", answer: "used to", explanation: "there used to be." },
        { prompt: "We ___ go to the beach every summer when I was small.", answer: "used to", explanation: "Opakovaný zvyk v minulosti → used to." }
      ]
    }
  ]
});

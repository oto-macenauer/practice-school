// Lesson: how to write the PET email, story and article – how they are marked, structure,
// useful phrases and linking words, with a short quiz. Practice tasks: pet-writing.js.
School.register({
  id: "5-anglictina-pet-writing-navod",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Jak se psaní hodnotí</h2>" +
        "<p>V části Writing napíšeš dva texty, každý asi <b>100 slov</b>: povinný <b>e-mail</b> a pak <b>příběh</b> nebo <b>článek</b> (vybereš si). " +
        "Každý text dostane 4 známky po 0–5 bodech:</p>"
    },
    {
      type: "table",
      head: ["Co se hodnotí", "Co to znamená pro tebe"],
      rows: [
        ["Content (obsah)", "Napíšeš o všem, co úkol chce – u e-mailu o všech 4 poznámkách."],
        ["Communicative Achievement (forma)", "E-mail vypadá jako e-mail: pozdrav, reakce, rozloučení. Kamarádovi píšeš jinak než učiteli."],
        ["Organisation (stavba)", "Text má odstavce a věty jsou spojené: because, so, but, when, also, then…"],
        ["Language (jazyk)", "Různá slova a aspoň pár delších vět. Malé chyby nevadí, když je text pořád srozumitelný."]
      ]
    },
    {
      type: "text",
      html:
        "<p>Na úspěch stačí zhruba <b>3 body z 5</b> v každé známce. Odvážnější věty se vyplatí, i když v nich uděláš malou chybu.</p>" +
        "<h2>📧 E-mail (Part 1)</h2>" +
        "<ol>" +
        "<li><b>Pozdrav:</b> <i>Dear Mr Hill,</i> (učitel) / <i>Hi Sam,</i> (kamarád)</li>" +
        "<li><b>Reakce na e-mail:</b> <i>Thanks for your email. That's a great idea!</i></li>" +
        "<li><b>Odstavec na každou poznámku</b> – a vždycky přidej <b>důvod</b> (because…).</li>" +
        "<li><b>Rozloučení:</b> <i>See you soon, / Best wishes, / Love,</i> + tvoje jméno</li>" +
        "</ol>" +
        "<p>⚠️ Nejčastější chyba: zapomenutá poznámka. Před psaním si je odškrtej v hlavě: 1, 2, 3, 4.</p>"
    },
    {
      type: "table",
      head: ["Poznámka říká", "Můžeš napsat"],
      rows: [
        ["Great! / Yes!", "That's a great idea! / I'd love to come!"],
        ["Suggest…", "Why don't we…? / We could… / How about…?"],
        ["Tell… / Say which", "I'd like… / I'd prefer… because…"],
        ["Explain", "That's because… / The reason is that…"],
        ["Sorry / No", "I'm afraid I can't, because…"]
      ]
    },
    {
      type: "text",
      html:
        "<h2>📚 Příběh (Part 2)</h2>" +
        "<ul>" +
        "<li>Začni <b>přesně danou větou</b> a piš o stejné osobě. Když věta říká <i>Anna</i>, píšeš <i>she</i>, ne <i>I</i>.</li>" +
        "<li><b>Začátek</b> (kde, kdo) → <b>problém</b> (co se stalo) → <b>konec</b> (jak to dopadlo).</li>" +
        "<li><b>Minulý čas:</b> <i>went, saw, was walking, had lost</i>.</li>" +
        "<li>Slova, která posouvají děj: <i>then, suddenly, after that, a few minutes later, in the end</i>.</li>" +
        "<li>Přidej <b>pocity</b>: <i>She was scared / surprised / delighted.</i></li>" +
        "</ul>" +
        "<h2>📰 Článek (Part 2)</h2>" +
        "<ul>" +
        "<li><b>Nadpis</b> a otázka na čtenáře: <i>Have you ever tried…?</i></li>" +
        "<li>Odpověz na <b>všechny otázky</b> z oznámení, každou s důvodem nebo příkladem.</li>" +
        "<li>Závěr pro čtenáře: <i>Why don't you try it? I'm sure you'll love it!</i></li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["Spojka", "Význam", "Příklad"],
      rows: [
        ["because", "protože", "I like it because it's exciting."],
        ["so", "takže", "It was raining, so we stayed at home."],
        ["but", "ale", "It's small but comfortable."],
        ["although", "přestože", "Although it was cold, we went swimming."],
        ["when", "když", "When I got home, I was very tired."],
        ["also / too", "také", "I also like music. / I like music too."],
        ["for example", "například", "You can do sports, for example tennis."],
        ["in the end", "nakonec", "In the end, we found the dog."]
      ]
    },
    {
      type: "text",
      html:
        "<p>💡 Hotový text můžeš zdarma nechat zkontrolovat na webu Cambridge <b>Write &amp; Improve</b> (writeandimprove.com) – ukáže chyby a odhadne úroveň. Nebo ho ukaž rodičům.</p>"
    }
  ],
  sections: [
    {
      id: "linking",
      title: "Linking words",
      icon: "🔗",
      type: "choice",
      instructions: "Choose the word that fits.",
      items: [
        { prompt: "I like swimming ___ it makes me feel relaxed.", options: ["because", "so", "although"], answer: "because", explanation: "because = protože (důvod)." },
        { prompt: "It was very late, ___ we took a taxi home.", options: ["so", "because", "but"], answer: "so", explanation: "so = takže (následek)." },
        { prompt: "___ it was raining, we played football in the park.", options: ["Although", "Because", "So"], answer: "Although", explanation: "Although = přestože (překvapivý opak)." },
        { prompt: "___ I got to the station, the train had already left.", options: ["When", "So", "But"], answer: "When", explanation: "When = když (čas)." },
        { prompt: "First we went to the museum. ___ we had lunch in a café.", options: ["After that", "Although", "Because"], answer: "After that", explanation: "After that = potom (pořadí v příběhu)." },
        { prompt: "We looked everywhere. ___, we found the keys under the sofa.", options: ["In the end", "For example", "Because"], answer: "In the end", explanation: "In the end = nakonec." },
        { prompt: "There's lots to do here, ___ swimming, cycling and climbing.", options: ["for example", "although", "in the end"], answer: "for example", explanation: "for example = například." },
        { prompt: "The hotel was small ___ very clean.", options: ["but", "so", "because"], answer: "but", explanation: "but = ale (dvě různé věci)." }
      ]
    },
    {
      id: "email-style",
      title: "Email phrases",
      icon: "📧",
      type: "choice",
      instructions: "Choose the best phrase.",
      items: [
        { prompt: "You're writing to your teacher, Mrs Brown. How do you start?", options: ["Dear Mrs Brown,", "Hey Brown!", "Hello my dear teacher Brown,"], answer: "Dear Mrs Brown,", explanation: "Učiteli: Dear + Mr / Mrs / Ms + příjmení." },
        { prompt: "The note says “Suggest…”. What do you write?", options: ["Why don't we have a picnic?", "I had a picnic last week.", "I don't really like picnics very much."], answer: "Why don't we have a picnic?", explanation: "Návrh: Why don't we…? / We could… / How about…?" },
        { prompt: "The note says “Explain”. Which sentence explains?", options: ["I can't come because I have a piano lesson.", "I can't come.", "Thanks for your email."], answer: "I can't come because I have a piano lesson.", explanation: "Vysvětlit = říct důvod: because…" },
        { prompt: "How do you finish an email to a friend?", options: ["See you soon,", "Dear friend,", "Yours truly, Sir"], answer: "See you soon,", explanation: "Kamarádovi: See you soon, / Love, / Bye for now, + jméno." },
        { prompt: "Your story must begin: “Leo found an old key in the garden.” Which next sentence is best?", options: ["He wondered what it opened.", "I wondered what it opened.", "They are wondering what it will open."], answer: "He wondered what it opened.", explanation: "Stejná osoba (Leo = he) a minulý čas." }
      ]
    }
  ]
});

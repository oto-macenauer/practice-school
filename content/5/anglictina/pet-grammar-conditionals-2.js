// PET grammar: second conditional (If I had a dog, I would walk it every day; If I were you…).
School.register({
  id: "5-anglictina-pet-grammar-conditionals-2",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Kdybych… – nereálné podmínky</h2>" +
        "<p>Když si představujeme něco, co <b>není pravda</b> nebo je <b>málo pravděpodobné</b>, použijeme <b>if + minulý čas</b> a <b>would + sloveso</b>.</p>"
    },
    {
      type: "table",
      head: ["If + minulý čas", "would + sloveso", "Česky"],
      rows: [
        ["If I had a dog,", "I would walk it every day.", "Kdybych měl psa, venčil bych ho každý den. (psa nemám)"],
        ["If we lived by the sea,", "we'd swim every day.", "Kdybychom bydleli u moře, plavali bychom každý den."],
        ["If I won a million,", "I'd buy a house for my parents.", "Kdybych vyhrál milion, koupil bych rodičům dům."],
        ["If I were you,", "I'd tell the teacher.", "Být tebou, řekl bych to učiteli. (rada)"]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>Minulý čas tu <b>neznamená minulost</b> – mluvíme o přítomnosti nebo budoucnosti, jen si to představujeme.</li>" +
        "<li>⚠️ Za <b>if</b> nikdy <i>would</i>: <i>If I <b>had</b></i>, ne <s>If I would have</s>.</li>" +
        "<li><b>would</b> se často zkracuje na <b>'d</b>: <i>I'd, we'd, she'd</i>.</li>" +
        "<li>U <b>be</b> se říká <b>were</b> pro všechny osoby: <i>If I were rich… If she were here…</i> (v hovoru i <i>was</i>).</li>" +
        "<li>Místo <i>would</i> může být <b>could</b> (mohl bych) nebo <b>might</b> (možná bych).</li>" +
        "<li><b>Porovnej:</b> <i>If it <b>rains</b>, I'<b>ll</b> take an umbrella.</i> (reálné – typ 1) × <i>If I <b>had</b> wings, I'<b>d</b> fly.</i> (nereálné – typ 2)</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "💭",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "If I ___ a lot of money, I would travel around the world.", options: ["had", "have", "would have"], answer: "had", explanation: "Nereálné → if + minulý čas: had." },
        { prompt: "If we lived in London, we ___ English every day.", options: ["would speak", "will speak", "spoke"], answer: "would speak", explanation: "Druhá část: would + sloveso." },
        { prompt: "If I ___ you, I'd say sorry.", options: ["were", "am", "would be"], answer: "were", explanation: "Rada: If I were you…" },
        { prompt: "What would you do if you ___ a ghost?", options: ["saw", "see", "would see"], answer: "saw", explanation: "Představa → minulý čas za if: saw." },
        { prompt: "If my grandma lived closer, I ___ her more often.", options: ["would visit", "visit", "will visit"], answer: "would visit", explanation: "Babička nebydlí blízko → nereálné → would visit." },
        { prompt: "If I could fly, I ___ to school.", options: ["would fly", "will fly", "flew"], answer: "would fly", explanation: "Létat neumím → would fly." },
        { prompt: "She would be happier if she ___ more friends.", options: ["had", "has", "would have"], answer: "had", explanation: "Za if minulý čas: had." },
        { prompt: "If it ___ tomorrow, we'll stay at home.", options: ["rains", "rained", "would rain"], answer: "rains", explanation: "Pozor, tohle je reálná budoucnost (typ 1): rains + will." },
        { prompt: "If I had a robot, it ___ my homework.", options: ["would do", "will do", "does"], answer: "would do", explanation: "Robota nemám → would do." },
        { prompt: "We ___ go to the cinema if we had more time.", options: ["could", "can", "will"], answer: "could", explanation: "Místo would může být could (mohli bychom)." }
      ]
    },
    {
      id: "write",
      title: "Write the verb",
      icon: "✏️",
      type: "write",
      instructions: "Write the correct form of the verb in brackets.",
      pick: "auto",
      items: [
        { prompt: "If I ___ (live) on a farm, I would have lots of animals.", answer: "lived", explanation: "if + minulý čas: lived." },
        { prompt: "If he ___ (know) the answer, he would tell us.", answer: "knew", explanation: "know – knew (nepravidelné)." },
        { prompt: "If we had a car, we ___ (drive) to the mountains.", answer: "would drive", accept: ["'d drive"], explanation: "would + sloveso." },
        { prompt: "If I were taller, I ___ (play) basketball.", answer: "would play", accept: ["'d play"], explanation: "would play." },
        { prompt: "If she ___ (be) here, she would help us.", answer: "were", accept: ["was"], explanation: "were pro všechny osoby (v hovoru i was)." },
        { prompt: "I ___ (not eat) that if I were you!", answer: "wouldn't eat", accept: ["would not eat"], explanation: "Zápor: wouldn't + sloveso." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["If", "I", "had", "a", "dog,", "I", "would", "walk", "it."], answer: "If I had a dog, I would walk it." },
        { words: ["If", "I", "were", "you,", "I'd", "ask", "for", "help."], answer: "If I were you, I'd ask for help." },
        { words: ["What", "would", "you", "do", "if", "you", "were", "invisible?"], answer: "What would you do if you were invisible?" },
        { words: ["We", "would", "be", "late", "if", "we", "walked."], answer: "We would be late if we walked." }
      ]
    }
  ]
});

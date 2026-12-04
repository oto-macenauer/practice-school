// PET grammar: zero and first conditional (If it rains, we stay / we'll stay at home).
School.register({
  id: "5-anglictina-pet-grammar-conditionals-0-1",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Když… – věty s <i>if</i></h2>" +
        "<p>Věta s <b>if</b> má dvě části: <b>podmínku</b> (if…) a <b>výsledek</b>. Podle toho, jestli mluvíme o něčem, co platí vždycky, nebo o budoucnosti, použijeme jiné časy.</p>"
    },
    {
      type: "table",
      head: ["Typ", "Kdy", "If + …", "výsledek", "Příklad"],
      rows: [
        ["0 (zero)", "platí to vždycky (fakta, zvyky)", "přítomný čas", "přítomný čas", "If you heat ice, it melts."],
        ["1 (first)", "reálná budoucnost", "přítomný čas", "will + sloveso", "If it rains tomorrow, we'll stay at home."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>⚠️ Za <b>if</b> nikdy nepíšeme <i>will</i>: <i>If it <b>rains</b></i>, ne <s>If it will rain</s>. Česky sice řekneš „když bude pršet“, anglicky ale přítomný čas.</li>" +
        "<li>Stejně funguje <b>when</b>, <b>as soon as</b>, <b>before</b>, <b>after</b>, <b>until</b>: <i>I'll call you when I <b>get</b> home.</i></li>" +
        "<li><b>unless</b> = if… not (pokud ne): <i>We'll be late unless we hurry.</i> = <i>…if we don't hurry.</i></li>" +
        "<li>Pořadí můžeš otočit. Když začínáš <i>if</i>, dej <b>čárku</b>: <i>If you're tired, go to bed.</i> / <i>Go to bed if you're tired.</i></li>" +
        "<li>Ve výsledku může být i <b>rozkaz</b> nebo <b>can / may / might</b>: <i>If you see Tom, tell him. If we finish early, we can play.</i></li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "🔀",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "If it ___ tomorrow, we'll go to the beach.", options: ["is sunny", "will be sunny", "would be sunny"], answer: "is sunny", explanation: "Za if přítomný čas, i když mluvíme o zítřku." },
        { prompt: "If you heat water to 100 degrees, it ___.", options: ["boils", "will boiling", "boiled"], answer: "boils", explanation: "Fakt, který platí vždycky → typ 0: přítomný + přítomný." },
        { prompt: "If you don't hurry, you ___ the bus.", options: ["will miss", "miss", "missed"], answer: "will miss", explanation: "Reálná budoucnost → will + sloveso." },
        { prompt: "I'll call you as soon as I ___ home.", options: ["get", "will get", "got"], answer: "get", explanation: "As soon as funguje jako if – za ním přítomný čas." },
        { prompt: "We won't go out ___ it stops raining.", options: ["unless", "if", "when"], answer: "unless", explanation: "unless = pokud ne: nepůjdeme ven, pokud nepřestane pršet." },
        { prompt: "If my cat is hungry, she ___ at the door.", options: ["waits", "will waiting", "waited"], answer: "waits", explanation: "Zvyk, který se opakuje → typ 0." },
        { prompt: "If you ___ Anna, say hello from me.", options: ["see", "will see", "saw"], answer: "see", explanation: "Ve výsledku je rozkaz (say hello), za if přítomný čas." },
        { prompt: "What ___ if you lose your phone?", options: ["will you do", "do you will", "you will do"], answer: "will you do", explanation: "Otázka: will + podmět + sloveso." },
        { prompt: "If she studies hard, she ___ pass the exam.", options: ["might", "might to", "mights"], answer: "might", explanation: "Místo will může být might (možná). Bez to a bez -s." },
        { prompt: "Wait here until I ___ back.", options: ["come", "will come", "came"], answer: "come", explanation: "Until funguje jako if – za ním přítomný čas." }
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
        { prompt: "If it ___ (snow), we'll build a snowman.", answer: "snows", explanation: "Za if přítomný čas: it snows (3. osoba → -s)." },
        { prompt: "If you press this button, the light ___ (go) on.", answer: "goes", explanation: "Typ 0 – vždycky to tak funguje: it goes." },
        { prompt: "If we leave now, we ___ (catch) the train.", answer: "will catch", accept: ["'ll catch"], explanation: "Výsledek v budoucnosti: will catch." },
        { prompt: "If you don't eat breakfast, you ___ (be) hungry at school.", answer: "will be", accept: ["'ll be"], explanation: "will be." },
        { prompt: "I won't tell anyone if you ___ (not want) me to.", answer: "don't want", accept: ["do not want"], explanation: "Za if přítomný čas v záporu: don't want." },
        { prompt: "When Dad ___ (come) home, we'll have dinner.", answer: "comes", explanation: "Za when přítomný čas: Dad comes." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["If", "it", "rains,", "we", "will", "stay", "at", "home."], answer: "If it rains, we will stay at home." },
        { words: ["I'll", "help", "you", "if", "you", "want."], answer: "I'll help you if you want." },
        { words: ["If", "you", "mix", "blue", "and", "yellow,", "you", "get", "green."], answer: "If you mix blue and yellow, you get green." },
        { words: ["We'll", "miss", "the", "film", "unless", "we", "hurry."], answer: "We'll miss the film unless we hurry." }
      ]
    }
  ]
});

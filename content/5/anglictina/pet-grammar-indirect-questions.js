// PET grammar: indirect (embedded) questions – Do you know where…? Can you tell me what time…? I wonder why…
School.register({
  id: "5-anglictina-pet-grammar-indirect-questions",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Zdvořilé otázky – <i>Do you know where the station is?</i></h2>" +
        "<p>Když se ptáš zdvořile nebo otázka je uvnitř jiné věty, <b>slovosled je jako v oznamovací větě</b> a mizí <b>do / does / did</b>. " +
        "V PET Reading 6 se tu často doplňuje <b>what</b>, <b>where</b> nebo <b>if</b>.</p>"
    },
    {
      type: "table",
      head: ["Přímá otázka", "Nepřímá otázka"],
      rows: [
        ["Where is the station?", "Do you know where the station is?"],
        ["What time does the film start?", "Can you tell me what time the film starts?"],
        ["Why did she leave?", "I wonder why she left."],
        ["Is the museum open?", "Do you know if the museum is open?"],
        ["Can I park here?", "Could you tell me whether I can park here?"]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>Úvod: <i>Do you know…? Can you tell me…? Could you tell me…? I wonder… I don't know… I'd like to know…</i></li>" +
        "<li>Po tazacím slově <b>podmět + sloveso</b>: <i>where the station <b>is</b></i>, ne <s>where is the station</s>.</li>" +
        "<li><b>do / does / did zmizí</b>, sloveso dostane jejich tvar: <i>what time it start<b>s</b>, why she left</i>.</li>" +
        "<li>Otázka ano/ne → <b>if</b> nebo <b>whether</b>: <i>Do you know <b>if</b> Tom is coming?</i></li>" +
        "<li>Otazník jen tehdy, když je otázkou celá věta: <i>Do you know where he is?</i> × <i>I wonder where he is.</i></li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct question",
      icon: "❓",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "Do you know where ___?", options: ["the post office is", "is the post office", "does the post office"], answer: "the post office is", explanation: "Slovosled jako ve větě: the post office is." },
        { prompt: "Can you tell me what time ___?", options: ["the shop opens", "does the shop open", "opens the shop"], answer: "the shop opens", explanation: "Bez does, sloveso s -s: the shop opens." },
        { prompt: "I wonder why ___ so late.", options: ["he was", "was he", "did he be"], answer: "he was", explanation: "I wonder + podmět + sloveso." },
        { prompt: "Do you know ___ Anna likes chocolate?", options: ["if", "that", "what"], answer: "if", explanation: "Otázka ano/ne → if." },
        { prompt: "Could you tell me how much ___?", options: ["this costs", "does this cost", "costs this"], answer: "this costs", explanation: "Bez does: this costs." },
        { prompt: "I don't know where ___ my keys.", options: ["I left", "did I leave", "left I"], answer: "I left", explanation: "Bez did, minulý čas: I left." },
        { prompt: "Do you know who ___ this picture?", options: ["painted", "did paint", "did painted"], answer: "painted", explanation: "who je podmět → rovnou sloveso: who painted." },
        { prompt: "Can you tell me ___ the bus stop is?", options: ["where", "if", "that"], answer: "where", explanation: "Ptáme se na místo → where." },
        { prompt: "I'd like to know ___ you are going to do this summer.", options: ["what", "if", "which"], answer: "what", explanation: "Co budeš dělat → what." },
        { prompt: "Do you know whether ___ open on Sundays?", options: ["the pool is", "is the pool", "does the pool"], answer: "the pool is", explanation: "whether + podmět + sloveso." }
      ]
    },
    {
      id: "write",
      title: "Write one word",
      icon: "✏️",
      type: "write",
      instructions: "Write ONE word in the gap.",
      pick: "auto",
      items: [
        { prompt: "Do you know ___ the nearest bank is? I need some money.", answer: "where", explanation: "Místo → where." },
        { prompt: "Can you tell me ___ time the train leaves?", answer: "what", explanation: "what time = v kolik." },
        { prompt: "I wonder ___ she is so happy today.", answer: "why", explanation: "Důvod → why." },
        { prompt: "Do you know ___ Tom is coming to the party? Yes or no?", answer: "if", accept: ["whether"], explanation: "Otázka ano/ne → if / whether." },
        { prompt: "Could you tell me how ___ this T-shirt costs?", answer: "much", explanation: "how much = kolik (stojí)." },
        { prompt: "I don't know ___ wrote this book.", answer: "who", explanation: "Kdo → who." }
      ]
    },
    {
      id: "order",
      title: "Make the question",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["Do", "you", "know", "where", "the", "toilet", "is?"], answer: "Do you know where the toilet is?" },
        { words: ["Can", "you", "tell", "me", "what", "time", "it", "is?"], answer: "Can you tell me what time it is?" },
        { words: ["I", "wonder", "why", "she", "left", "early."], answer: "I wonder why she left early." },
        { words: ["Do", "you", "know", "if", "the", "museum", "is", "open?"], answer: "Do you know if the museum is open?" }
      ]
    }
  ]
});

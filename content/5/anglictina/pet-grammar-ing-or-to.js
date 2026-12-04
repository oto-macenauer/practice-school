// PET grammar: verb + -ing or to + infinitive (enjoy swimming, want to swim), -ing after prepositions.
School.register({
  id: "5-anglictina-pet-grammar-ing-or-to",
  lesson: [
    {
      type: "text",
      html:
        "<h2><i>enjoy swimming</i> × <i>want to swim</i></h2>" +
        "<p>Když jdou dvě slovesa po sobě, druhé má buď <b>-ing</b>, nebo <b>to</b> + sloveso. Záleží na <b>prvním slovesu</b> – musíš se to naučit. V PET Reading 5 a 6 je to častý chyták.</p>"
    },
    {
      type: "table",
      head: ["+ -ing", "+ to + sloveso"],
      rows: [
        ["enjoy – I enjoy reading.", "want – I want to go home."],
        ["finish – Have you finished eating?", "decide – We decided to stay."],
        ["mind – Do you mind waiting?", "hope – I hope to see you."],
        ["stop – Stop talking!", "learn – She's learning to swim."],
        ["avoid – Avoid eating late.", "plan – They plan to visit Rome."],
        ["miss – I miss playing with you.", "forget – Don't forget to call me."],
        ["suggest – He suggested going out.", "agree / offer / promise / need / try"],
        ["like / love / hate – obojí jde: I love swimming / to swim.", "would like – I'd like to go. (vždycky to)"]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Další pravidla:</b></p>" +
        "<ul>" +
        "<li>Po <b>předložce</b> je vždycky <b>-ing</b>: <i>good <b>at</b> drawing, interested <b>in</b> learning, before leaving, instead of watching TV</i>.</li>" +
        "<li>⚠️ <b>look forward to</b> + -ing: <i>I'm looking forward to seeing you.</i> (to je tu předložka)</li>" +
        "<li><b>-ing</b> může být i podmět: <i><b>Swimming</b> is good for you.</i></li>" +
        "<li>Po <b>can, must, should, will, might</b> a <b>let / make</b> je sloveso <b>bez to</b>: <i>Mum let me stay up late.</i></li>" +
        "<li><b>Účel</b> (proč) = to: <i>I went to the shop <b>to buy</b> milk.</i></li>" +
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
        { prompt: "I really enjoy ___ to music.", options: ["listening", "to listen", "listen"], answer: "listening", explanation: "enjoy + -ing." },
        { prompt: "We decided ___ a pizza.", options: ["to order", "ordering", "order"], answer: "to order", explanation: "decide + to." },
        { prompt: "Have you finished ___ your room?", options: ["tidying", "to tidy", "tidy"], answer: "tidying", explanation: "finish + -ing." },
        { prompt: "Don't forget ___ your homework.", options: ["to bring", "bringing", "bring"], answer: "to bring", explanation: "forget + to (nezapomeň udělat)." },
        { prompt: "She's very good at ___ pictures.", options: ["drawing", "to draw", "draw"], answer: "drawing", explanation: "Po předložce (at) → -ing." },
        { prompt: "Would you like ___ with us?", options: ["to come", "coming", "come"], answer: "to come", explanation: "would like + to." },
        { prompt: "I'm looking forward to ___ my cousins.", options: ["seeing", "see", "saw"], answer: "seeing", explanation: "look forward to + -ing." },
        { prompt: "Do you mind ___ the window?", options: ["opening", "to open", "open"], answer: "opening", explanation: "mind + -ing." },
        { prompt: "My parents let me ___ up late on Fridays.", options: ["stay", "to stay", "staying"], answer: "stay", explanation: "let + sloveso bez to." },
        { prompt: "He went to the library ___ a book.", options: ["to borrow", "borrowing", "for borrow"], answer: "to borrow", explanation: "Účel (proč tam šel) → to." },
        { prompt: "We hope ___ the match on Saturday.", options: ["to win", "winning", "win"], answer: "to win", explanation: "hope + to." },
        { prompt: "Tom suggested ___ to the park.", options: ["going", "to go", "go"], answer: "going", explanation: "suggest + -ing." }
      ]
    },
    {
      id: "write",
      title: "Write the verb",
      icon: "✏️",
      type: "write",
      instructions: "Write the verb in brackets with -ing or with to (for example: swimming / to swim).",
      pick: "auto",
      items: [
        { prompt: "My sister wants ___ (become) a vet.", answer: "to become", explanation: "want + to." },
        { prompt: "I hate ___ (get) up early.", answer: "getting", accept: ["to get"], explanation: "hate + -ing (nebo to)." },
        { prompt: "Stop ___ (make) that noise!", answer: "making", explanation: "stop + -ing = přestaň." },
        { prompt: "They agreed ___ (help) us.", answer: "to help", explanation: "agree + to." },
        { prompt: "She's interested in ___ (learn) Japanese.", answer: "learning", explanation: "Po předložce in → -ing." },
        { prompt: "___ (read) before bed helps me sleep.", answer: "Reading", explanation: "-ing jako podmět věty." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["I", "enjoy", "playing", "the", "guitar."], answer: "I enjoy playing the guitar." },
        { words: ["We", "decided", "to", "stay", "at", "home."], answer: "We decided to stay at home." },
        { words: ["She", "is", "good", "at", "telling", "jokes."], answer: "She is good at telling jokes." },
        { words: ["I'm", "looking", "forward", "to", "meeting", "you."], answer: "I'm looking forward to meeting you." }
      ]
    }
  ]
});

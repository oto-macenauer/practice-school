// PET grammar: obligation and advice – must, have to, mustn't, don't have to, should, needn't.
// The trap for Czech speakers: mustn't (= nesmíš) × don't have to (= nemusíš).
School.register({
  id: "5-anglictina-pet-grammar-must-have-to",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Musím, nesmím, nemusím, měl bych</h2>" +
        "<p>V PET Reading 1 (cedulky a zprávy) skoro vždycky jde o to, jestli něco <b>musíš</b>, <b>nesmíš</b>, nebo jen <b>můžeš</b>. Proto je dobré tahle slovesa umět přesně.</p>"
    },
    {
      type: "table",
      head: ["Sloveso", "Česky", "Příklad"],
      rows: [
        ["must", "musím (sám to cítím / pravidlo)", "I must call Grandma today."],
        ["have to / has to", "musím (někdo mi to nařizuje)", "We have to wear a uniform."],
        ["mustn't", "nesmím ❌", "You mustn't run near the pool."],
        ["don't have to / doesn't have to", "nemusím (není to nutné)", "You don't have to come if you're busy."],
        ["needn't", "nemusím (= don't have to)", "You needn't bring food."],
        ["should / shouldn't", "měl bych / neměl bych (rada)", "You should go to bed earlier."],
        ["had to", "musel jsem (minulost)", "I had to walk home yesterday."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>⚠️ <b>mustn't</b> ≠ <b>don't have to</b>! <i>You mustn't go</i> = nesmíš jít. <i>You don't have to go</i> = nemusíš jít (ale můžeš).</li>" +
        "<li>Po <b>must, mustn't, should, needn't</b> je sloveso <b>bez to</b> a bez -s: <i>She must go</i>, ne <s>She musts to go</s>.</li>" +
        "<li><b>have to</b> se chová jako normální sloveso: <i>She <b>has</b> to go. <b>Do</b> you have to go? I <b>don't</b> have to go.</i></li>" +
        "<li><b>must</b> nemá minulý čas – použij <b>had to</b>: <i>Yesterday I had to wait an hour.</i></li>" +
        "<li>Na cedulích: <i>must not / not allowed / no…</i> = zákaz; <i>you can / you may</i> = smíš; <i>should</i> = doporučení.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "⚠️",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "You ___ touch the paintings in the museum. It's not allowed.", options: ["mustn't", "don't have to", "should"], answer: "mustn't", explanation: "Je to zakázané → mustn't (nesmíš)." },
        { prompt: "It's Saturday, so I ___ get up early.", options: ["don't have to", "mustn't", "must"], answer: "don't have to", explanation: "Není to nutné → don't have to (nemusím)." },
        { prompt: "You look tired. You ___ go to bed.", options: ["should", "mustn't", "don't have to"], answer: "should", explanation: "Rada → should." },
        { prompt: "My brother ___ wear glasses for reading.", options: ["has to", "have to", "must to"], answer: "has to", explanation: "He / she → has to. Po must nikdy to." },
        { prompt: "Yesterday we ___ walk home because the bus didn't come.", options: ["had to", "must", "have to"], answer: "had to", explanation: "Minulost → had to (must minulý čas nemá)." },
        { prompt: "___ you have to do homework every day?", options: ["Do", "Have", "Must"], answer: "Do", explanation: "Otázka s have to: Do you have to…?" },
        { prompt: "You ___ bring anything to the party. We've got everything.", options: ["needn't", "mustn't", "should"], answer: "needn't", explanation: "needn't = nemusíš (není potřeba)." },
        { prompt: "Students ___ use phones during the test. It's a school rule.", options: ["mustn't", "needn't", "don't have to"], answer: "mustn't", explanation: "Školní pravidlo, zákaz → mustn't." },
        { prompt: "You ___ eat so many sweets. They're bad for your teeth.", options: ["shouldn't", "don't have to", "needn't"], answer: "shouldn't", explanation: "Rada (neměl bys) → shouldn't." },
        { prompt: "The museum is free, so you ___ pay.", options: ["don't have to", "mustn't", "have to"], answer: "don't have to", explanation: "Je zdarma → nemusíš platit: don't have to." }
      ]
    },
    {
      id: "meaning",
      title: "What does it mean?",
      icon: "🪧",
      type: "choice",
      instructions: "Choose the sentence with the same meaning.",
      items: [
        { prompt: "“You mustn't swim here.”", options: ["Swimming here is not allowed.", "You can swim here if you want.", "You need to swim here."], answer: "Swimming here is not allowed.", explanation: "mustn't = zákaz." },
        { prompt: "“You don't have to wear a tie.”", options: ["Wearing a tie is not allowed.", "A tie is not necessary.", "You must wear a tie."], answer: "A tie is not necessary.", explanation: "don't have to = není nutné." },
        { prompt: "“You should book a table.”", options: ["It's a good idea to book a table.", "You can't book a table.", "Tables are not necessary."], answer: "It's a good idea to book a table.", explanation: "should = rada, dobrý nápad." },
        { prompt: "“Visitors must sign in at reception.”", options: ["Visitors can sign in if they want.", "Visitors have to write their name at reception.", "Visitors mustn't go to reception."], answer: "Visitors have to write their name at reception.", explanation: "must = musí." },
        { prompt: "“You needn't print your ticket.”", options: ["You mustn't print your ticket.", "Printing your ticket isn't necessary.", "You should print your ticket."], answer: "Printing your ticket isn't necessary.", explanation: "needn't = není potřeba." }
      ]
    },
    {
      id: "write",
      title: "Write the missing words",
      icon: "✏️",
      type: "write",
      instructions: "Write mustn't, don't have to, doesn't have to, should or had to.",
      pick: "auto",
      items: [
        { prompt: "You ___ shout in the library. People are reading.", answer: "mustn't", accept: ["must not"], explanation: "Zákaz → mustn't." },
        { prompt: "We ___ wear a uniform at my school. We can wear what we like.", answer: "don't have to", accept: ["do not have to"], explanation: "Není nutné → don't have to." },
        { prompt: "My dad ___ work on Sundays. He stays at home.", answer: "doesn't have to", accept: ["does not have to"], explanation: "He → doesn't have to." },
        { prompt: "It's cold outside. You ___ take a jacket.", answer: "should", explanation: "Rada → should." },
        { prompt: "I was ill last week, so I ___ stay in bed.", answer: "had to", explanation: "Minulost → had to." }
      ]
    }
  ]
});

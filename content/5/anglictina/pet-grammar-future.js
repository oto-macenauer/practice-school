// PET grammar: talking about the future – will, going to, present continuous for arrangements,
// and present simple for timetables.
School.register({
  id: "5-anglictina-pet-grammar-future",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Budoucnost – <i>will</i>, <i>going to</i>, <i>I'm meeting…</i></h2>" +
        "<p>Česky máme jeden budoucí čas, anglicky se vybírá podle toho, <b>jak moc je věc naplánovaná</b>. V PET e-mailu skoro vždycky píšeš o budoucnosti (návrh, plán, slib).</p>"
    },
    {
      type: "table",
      head: ["Tvar", "Kdy", "Příklad"],
      rows: [
        ["will + sloveso", "rozhodnutí teď, nabídka, slib, odhad", "It's cold – I'll close the window. I think it will rain."],
        ["going to + sloveso", "plán, úmysl (už jsem se rozhodl)", "I'm going to learn the guitar this year."],
        ["going to + sloveso", "je vidět, že se to stane", "Look at those clouds! It's going to rain."],
        ["přítomný průběhový", "domluvená schůzka, akce v kalendáři", "I'm meeting Anna at five. We're flying to Spain on Friday."],
        ["přítomný prostý", "jízdní řád, program", "The train leaves at 8.15. The film starts at seven."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li><b>will</b> má zkrácený tvar <b>'ll</b> a zápor <b>won't</b>: <i>I won't tell anyone.</i></li>" +
        "<li><b>Nabídka:</b> <i>I'll help you!</i> <b>Návrh</b> v otázce: <i>Shall we go to the cinema?</i></li>" +
        "<li>Odhad s <i>I think / probably / maybe</i> → will: <i>She'll probably be late.</i></li>" +
        "<li>⚠️ Za <b>if / when</b> přítomný čas, ne will: <i>When I <b>get</b> home, I'll call you.</i></li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the best form",
      icon: "🔮",
      type: "choice",
      instructions: "Choose the best form.",
      pick: "auto",
      items: [
        { prompt: "“The phone is ringing.” “OK, I ___ it.”", options: ["'ll answer", "'m going to answer", "answer"], answer: "'ll answer", explanation: "Rozhodnutí v tu chvíli → will." },
        { prompt: "We ___ visit Grandma next weekend – we decided yesterday.", options: ["are going to", "will", "visit"], answer: "are going to", explanation: "Plán už rozhodnutý dřív → going to." },
        { prompt: "Look at that boy on the wall! He ___ fall!", options: ["'s going to", "will", "falls"], answer: "'s going to", explanation: "Je vidět, že se to stane → going to." },
        { prompt: "I ___ the dentist at three o'clock tomorrow.", options: ["'m seeing", "see", "will to see"], answer: "'m seeing", explanation: "Domluvená schůzka → přítomný průběhový." },
        { prompt: "The bus ___ at 7.45 every morning.", options: ["leaves", "is going to leave", "will leaving"], answer: "leaves", explanation: "Jízdní řád → přítomný prostý." },
        { prompt: "I think Spain ___ the match.", options: ["will win", "is winning", "wins"], answer: "will win", explanation: "Odhad s I think → will." },
        { prompt: "That bag looks heavy. I ___ you.", options: ["'ll help", "'m helping", "help"], answer: "'ll help", explanation: "Nabídka → will." },
        { prompt: "___ we meet outside the cinema?", options: ["Shall", "Will", "Are"], answer: "Shall", explanation: "Návrh: Shall we…?" },
        { prompt: "Don't worry, I ___ tell anyone your secret.", options: ["won't", "am not", "don't"], answer: "won't", explanation: "Slib → won't (will not)." },
        { prompt: "When I ___ older, I'm going to be a vet.", options: ["am", "will be", "be"], answer: "am", explanation: "Za when přítomný čas." }
      ]
    },
    {
      id: "write",
      title: "Write the verb",
      icon: "✏️",
      type: "write",
      instructions: "Write will / won't or going to with the verb in brackets.",
      pick: "auto",
      items: [
        { prompt: "I'm hungry. I think I ___ (have) a sandwich.", answer: "will have", accept: ["'ll have"], explanation: "Rozhodnutí teď → will have." },
        { prompt: "My sister ___ (study) medicine – she's already chosen a university.", answer: "is going to study", accept: ["'s going to study"], explanation: "Hotový plán → is going to study." },
        { prompt: "It's very late. The shops ___ (not be) open now.", answer: "won't be", accept: ["will not be"], explanation: "Odhad → won't be." },
        { prompt: "Look at the sky! It ___ (snow).", answer: "is going to snow", accept: ["'s going to snow"], explanation: "Je to vidět → is going to snow." },
        { prompt: "Don't carry that box. I ___ (do) it.", answer: "will do", accept: ["'ll do"], explanation: "Nabídka → will do." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["I'm", "going", "to", "learn", "to", "swim."], answer: "I'm going to learn to swim." },
        { words: ["Shall", "we", "go", "to", "the", "park?"], answer: "Shall we go to the park?" },
        { words: ["We're", "meeting", "Tom", "at", "six", "o'clock."], answer: "We're meeting Tom at six o'clock." },
        { words: ["I", "think", "it", "will", "be", "sunny."], answer: "I think it will be sunny." }
      ]
    }
  ]
});

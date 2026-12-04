// PET grammar: the passive – present and past simple (is made, was built), plus by + who did it.
School.register({
  id: "5-anglictina-pet-grammar-passive",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Trpný rod – <i>is made, was built</i></h2>" +
        "<p>Trpný rod použijeme, když je důležitější, <b>co se stalo</b>, než <b>kdo to udělal</b> – nebo když to nevíme.</p>" +
        "<ul>" +
        "<li><b>Činný:</b> <i>Someone built this castle in 1350.</i> (Někdo postavil…)</li>" +
        "<li><b>Trpný:</b> <i>This castle <b>was built</b> in 1350.</i> (Hrad byl postaven…)</li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["Čas", "Tvar", "Příklad"],
      rows: [
        ["přítomný", "am / is / are + 3. tvar", "Cheese is made from milk."],
        ["minulý", "was / were + 3. tvar", "The windows were broken last night."],
        ["s modálním slovesem", "can / must / will + be + 3. tvar", "Phones must be switched off."],
        ["otázka", "Is / Was + podmět + 3. tvar?", "Where was this photo taken?"],
        ["zápor", "isn't / wasn't + 3. tvar", "The letter wasn't sent."]
      ]
    },
    {
      type: "text",
      html:
        "<p><b>Pravidla:</b></p>" +
        "<ul>" +
        "<li>Vždycky potřebuješ <b>be</b> + <b>3. tvar</b> (past participle): <i>made, written, eaten, sold, played</i>.</li>" +
        "<li><b>is / are</b> podle podmětu: <i>English <b>is</b> spoken… Bananas <b>are</b> grown…</i></li>" +
        "<li>Kdo to udělal, řekneme pomocí <b>by</b>: <i>Harry Potter was written <b>by</b> J. K. Rowling.</i></li>" +
        "<li>V PET to často uvidíš v textech o historii, vynálezech a o tom, jak se co vyrábí.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "choose",
      title: "Choose the correct form",
      icon: "🏰",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "Paper ___ from trees.", options: ["is made", "was making", "is make"], answer: "is made", explanation: "is + 3. tvar (make – made – made)." },
        { prompt: "This bridge ___ in 1890.", options: ["was built", "is built", "has building"], answer: "was built", explanation: "V minulosti (1890) → was + 3. tvar." },
        { prompt: "Oranges ___ in Spain.", options: ["are grown", "is grown", "are grow"], answer: "are grown", explanation: "Oranges = množné číslo → are + grown." },
        { prompt: "The film was directed ___ a young woman from Brno.", options: ["by", "from", "of"], answer: "by", explanation: "Kdo to udělal → by." },
        { prompt: "Our car ___ last night!", options: ["was stolen", "was stealing", "was steal"], answer: "was stolen", explanation: "steal – stole – stolen." },
        { prompt: "English ___ in many countries.", options: ["is spoken", "is speaking", "is speak"], answer: "is spoken", explanation: "speak – spoke – spoken." },
        { prompt: "Where ___ these photos taken?", options: ["were", "was", "did"], answer: "were", explanation: "Photos = množné číslo, minulost → were." },
        { prompt: "Mobile phones must ___ off during the test.", options: ["be switched", "switched", "be switch"], answer: "be switched", explanation: "must + be + 3. tvar." },
        { prompt: "The windows ___ cleaned every week.", options: ["are", "is", "were being"], answer: "are", explanation: "Každý týden (zvyk) a windows = množné číslo → are." },
        { prompt: "The pyramids ___ thousands of years ago.", options: ["were built", "are built", "were building"], answer: "were built", explanation: "Minulost → were built." }
      ]
    },
    {
      id: "write",
      title: "Write the passive",
      icon: "✏️",
      type: "write",
      instructions: "Write the passive form of the verb in brackets.",
      pick: "auto",
      items: [
        { prompt: "The Mona Lisa ___ (paint) by Leonardo da Vinci.", answer: "was painted", explanation: "Minulost → was painted." },
        { prompt: "Chocolate ___ (make) from cocoa beans.", answer: "is made", explanation: "Obecně platí → is made." },
        { prompt: "The letters ___ (deliver) yesterday morning.", answer: "were delivered", explanation: "Letters = množné, včera → were delivered." },
        { prompt: "Football ___ (play) all over the world.", answer: "is played", explanation: "is played." },
        { prompt: "The telephone ___ (invent) in 1876.", answer: "was invented", explanation: "was invented." },
        { prompt: "These books ___ (write) by children.", answer: "were written", accept: ["are written"], explanation: "write – wrote – written: were written (nebo are written)." }
      ]
    },
    {
      id: "order",
      title: "Make the sentence",
      icon: "🧱",
      type: "order",
      instructions: "Put the words in the correct order.",
      items: [
        { words: ["The", "castle", "was", "built", "in", "1350."], answer: "The castle was built in 1350." },
        { words: ["Rice", "is", "grown", "in", "China."], answer: "Rice is grown in China." },
        { words: ["The", "song", "was", "written", "by", "my", "cousin."], answer: "The song was written by my cousin." },
        { words: ["Where", "was", "your", "bike", "found?"], answer: "Where was your bike found?" }
      ]
    }
  ]
});

// PET grammar: present perfect with for / since / How long…? and present perfect × past simple (ago, last…).
// Builds on the 5th grade Unit 3 present perfect lessons.
School.register({
  id: "5-anglictina-pet-grammar-for-since",
  lesson: [
    {
      type: "text",
      html:
        "<h2><i>for</i> × <i>since</i> – jak dlouho</h2>" +
        "<p>Když něco <b>začalo v minulosti a trvá dodnes</b>, anglicky použiješ <b>present perfect</b> (have / has + 3. tvar), ne přítomný čas jako v češtině.</p>" +
        "<ul>" +
        "<li>⚠️ <i>Bydlím tady od roku 2020.</i> = <i>I <b>have lived</b> here since 2020.</i>, ne <s>I live here since 2020</s>.</li>" +
        "<li><i>Znám ji tři roky.</i> = <i>I'<b>ve known</b> her for three years.</i></li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["", "+ co", "Příklady"],
      rows: [
        ["for", "délka (jak dlouho)", "for ten minutes, for two weeks, for a long time, for ages"],
        ["since", "začátek (od kdy)", "since 2019, since Monday, since I was six, since last summer"],
        ["How long…?", "otázka na délku", "How long have you had your dog? – For two years."]
      ]
    },
    {
      type: "text",
      html:
        "<h2>Present perfect × minulý čas</h2>" +
        "<ul>" +
        "<li>S <b>přesným časem v minulosti</b> (<i>yesterday, last week, in 2020, two years ago</i>) → <b>minulý čas</b>: <i>I <b>met</b> her two years ago.</i></li>" +
        "<li>Trvá to <b>dodnes</b> → <b>present perfect</b>: <i>I'<b>ve known</b> her for two years.</i></li>" +
        "<li><b>ago</b> = před (s minulým časem): <i>three days ago</i> = před třemi dny.</li>" +
        "<li><b>since</b> + celá věta má za sebou minulý čas: <i>I've played tennis since I <b>was</b> seven.</i></li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "for-since",
      title: "for or since?",
      icon: "⏳",
      type: "choice",
      instructions: "Choose for, since or ago.",
      pick: "auto",
      items: [
        { prompt: "I've had this bike ___ two years.", options: ["for", "since", "ago"], answer: "for", explanation: "two years = délka → for." },
        { prompt: "We've lived here ___ 2018.", options: ["since", "for", "ago"], answer: "since", explanation: "2018 = začátek → since." },
        { prompt: "She moved to London three years ___.", options: ["ago", "for", "since"], answer: "ago", explanation: "před třemi lety → ago (s minulým časem)." },
        { prompt: "He's been ill ___ Monday.", options: ["since", "for", "ago"], answer: "since", explanation: "od pondělí → since." },
        { prompt: "I haven't seen my cousin ___ ages.", options: ["for", "since", "ago"], answer: "for", explanation: "for ages = strašně dlouho." },
        { prompt: "They've been friends ___ they were five.", options: ["since", "for", "ago"], answer: "since", explanation: "od doby, kdy jim bylo pět → since." },
        { prompt: "We've waited ___ twenty minutes!", options: ["for", "since", "ago"], answer: "for", explanation: "délka → for." },
        { prompt: "I've known Tom ___ last summer.", options: ["since", "for", "ago"], answer: "since", explanation: "od loňského léta → since." }
      ]
    },
    {
      id: "tense",
      title: "Present perfect or past simple?",
      icon: "🔀",
      type: "choice",
      instructions: "Choose the correct form.",
      pick: "auto",
      items: [
        { prompt: "I ___ here since I was born.", options: ["have lived", "live", "lived"], answer: "have lived", explanation: "Od narození dodnes → present perfect." },
        { prompt: "We ___ to Rome two years ago.", options: ["went", "have gone", "have been going"], answer: "went", explanation: "ago → minulý čas." },
        { prompt: "How long ___ your dog?", options: ["have you had", "do you have", "did you have"], answer: "have you had", explanation: "Jak dlouho (dodnes) → How long have you had…?" },
        { prompt: "She ___ her phone yesterday.", options: ["lost", "has lost", "has been losing"], answer: "lost", explanation: "yesterday → minulý čas." },
        { prompt: "My parents ___ married for fifteen years.", options: ["have been", "are", "were"], answer: "have been", explanation: "Dodnes jsou svoji → have been married for…" },
        { prompt: "When ___ you start learning English?", options: ["did", "have", "do"], answer: "did", explanation: "When…? = přesný čas → minulý čas (did)." },
        { prompt: "I ___ him since we were in the first class.", options: ["have known", "know", "knew"], answer: "have known", explanation: "since + dodnes → have known." },
        { prompt: "The film ___ ten minutes ago.", options: ["started", "has started", "has been starting"], answer: "started", explanation: "ago → minulý čas." }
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
        { prompt: "I ___ (have) this watch for a year.", answer: "have had", accept: ["'ve had"], explanation: "Dodnes → have had." },
        { prompt: "She ___ (live) in Brno since 2015.", answer: "has lived", accept: ["'s lived"], explanation: "since → has lived." },
        { prompt: "We ___ (meet) at a summer camp two years ago.", answer: "met", explanation: "ago → minulý čas: meet – met." },
        { prompt: "How long have you ___ (know) Anna?", answer: "known", explanation: "know – knew – known." },
        { prompt: "He ___ (not see) his grandparents since Christmas.", answer: "hasn't seen", accept: ["has not seen"], explanation: "Zápor: hasn't seen." }
      ]
    }
  ]
});

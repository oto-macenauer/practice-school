// PET Reading Part 6: open cloze – write ONE word. The answers are grammar words:
// since / for / ago, than, most, who / which / where, if, although, enough, too, auxiliaries, prepositions.
// Stage 1: single sentences. Stage 2: a short email with six gaps, like the exam.
School.register({
  id: "5-anglictina-pet-reading-6-open-cloze",
  sections: [
    {
      id: "sentences",
      title: "Write one word",
      icon: "✏️",
      type: "write",
      instructions: "Write ONE word in the gap. Check your spelling!",
      pick: "auto",
      items: [
        { prompt: "I've lived in Brno ___ I was five.", answer: "since", explanation: "since + začátek (od kdy): since 2020, since I was five." },
        { prompt: "We've been friends ___ three years.", answer: "for", explanation: "for + délka (jak dlouho): for three years, for a week." },
        { prompt: "My grandparents moved here twenty years ___.", answer: "ago", explanation: "twenty years ago = před dvaceti lety (s minulým časem)." },
        { prompt: "Have you ___ been to London?", answer: "ever", explanation: "Have you ever…? = Už jsi někdy…?" },
        { prompt: "This is the ___ exciting book I've ever read.", answer: "most", explanation: "Dlouhé přídavné jméno: the most exciting = nejnapínavější." },
        { prompt: "My brother is taller ___ my dad now.", answer: "than", explanation: "taller than = vyšší než." },
        { prompt: "The girl ___ sits next to me is from Slovakia.", answer: "who", accept: ["that"], explanation: "who u lidí (nebo that)." },
        { prompt: "That's the café ___ we had breakfast.", answer: "where", explanation: "where = kde (o místě)." },
        { prompt: "___ it rains tomorrow, we'll stay at home.", answer: "If", explanation: "If + přítomný čas, will + sloveso." },
        { prompt: "___ it was cold, we went swimming.", answer: "Although", accept: ["Though"], explanation: "Although = přestože." },
        { prompt: "I'm not old ___ to watch that film.", answer: "enough", explanation: "old enough = dost starý. Enough je ZA přídavným jménem." },
        { prompt: "There weren't ___ people at the party – only five.", answer: "many", explanation: "many + počitatelná podstatná jména v množném čísle (people)." },
        { prompt: "“I love pizza.” “So ___ I!”", answer: "do", explanation: "So do I = Já taky. Pomocné sloveso podle první věty: I love → do." },
        { prompt: "I ___ to be scared of the dark, but now I'm not.", answer: "used", explanation: "used to = dřív (ale už ne)." },
        { prompt: "If I ___ you, I'd tell the teacher.", answer: "were", accept: ["was"], explanation: "If I were you… = Být tebou…" },
        { prompt: "The new sports hall ___ opened last month.", answer: "was", explanation: "Trpný rod v minulosti: was opened = byla otevřena." },
        { prompt: "My friend asked me ___ I wanted to do at the weekend.", answer: "what", explanation: "asked me what I wanted – nepřímá otázka, slovosled jako v oznamovací větě." },
        { prompt: "___ was nobody at home when I called.", answer: "There", explanation: "There was / There is = byl tam / je tam." },
        { prompt: "We enjoyed ___ very much at the party.", answer: "ourselves", explanation: "enjoy yourself / ourselves = užít si to." },
        { prompt: "Can you look ___ my cat while I'm on holiday?", answer: "after", explanation: "look after = starat se o." },
        { prompt: "She's really good ___ drawing animals.", answer: "at", explanation: "good at = dobrý v něčem." },
        { prompt: "We usually go to school ___ bus.", answer: "by", explanation: "by bus / by car / by train – bez členu. Ale on foot." },
        { prompt: "I was born ___ 2015.", answer: "in", explanation: "in + rok / měsíc, on + den, at + hodina." },
        { prompt: "He hasn't finished his homework ___.", answer: "yet", explanation: "yet na konci záporné věty = ještě ne." }
      ]
    },
    {
      id: "texts",
      title: "Exam-style text",
      icon: "📧",
      type: "write",
      instructions: "Read the text. Write ONE word for each gap.",
      ordered: true,
      passages: [
        {
          passage:
            "Hi Jess,\n\n" +
            "Guess what? I've been skateboarding (1) ______ two months now, and I love it! I go to the new skatepark (2) ______ opened near our school in September. " +
            "It's much bigger (3) ______ the old one. At first I fell off all the time, but my cousin, (4) ______ is really good, has taught me some tricks.\n\n" +
            "Next week there's a competition, and I've decided to take part (5) ______ it. Why don't you come and watch? (6) ______ you like, you could try my board afterwards!\n\n" +
            "Love, Kate",
          items: [
            { prompt: "Kate (1): I've been skateboarding ___ two months now.", answer: "for", explanation: "for + délka: for two months." },
            { prompt: "Kate (2): the new skatepark ___ opened near our school.", answer: "which", accept: ["that"], explanation: "which / that u věcí." },
            { prompt: "Kate (3): It's much bigger ___ the old one.", answer: "than", explanation: "bigger than = větší než." },
            { prompt: "Kate (4): my cousin, ___ is really good, has taught me some tricks.", answer: "who", explanation: "who u lidí. Mezi čárkami nejde that." },
            { prompt: "Kate (5): I've decided to take part ___ it.", answer: "in", explanation: "take part in." },
            { prompt: "Kate (6): ___ you like, you could try my board afterwards!", answer: "If", explanation: "If you like = jestli chceš." }
          ]
        },
        {
          passage:
            "A day at the zoo\n\n" +
            "Last Saturday my family and I went to the zoo. It was (1) ______ first time I had seen a real elephant! We arrived early, so there (2) ______ not many people there. " +
            "My little sister wanted to see the penguins, but they were inside because it was (3) ______ hot for them.\n\n" +
            "We had lunch at a café (4) ______ we could watch the giraffes. In the afternoon, my dad asked a keeper (5) ______ the lions were so sleepy. " +
            "She explained that lions sleep for up to twenty hours a day! It was one of the (6) ______ exciting days of the summer.",
          items: [
            { prompt: "Zoo (1): It was ___ first time I had seen a real elephant!", answer: "the", accept: ["my"], explanation: "the first time = poprvé." },
            { prompt: "Zoo (2): so there ___ not many people there.", answer: "were", explanation: "there were + množné číslo (people), minulý čas." },
            { prompt: "Zoo (3): it was ___ hot for them.", answer: "too", accept: ["very"], explanation: "too hot for them = moc horko pro ně." },
            { prompt: "Zoo (4): a café ___ we could watch the giraffes.", answer: "where", explanation: "where = kde (o místě)." },
            { prompt: "Zoo (5): my dad asked a keeper ___ the lions were so sleepy.", answer: "why", explanation: "asked why = zeptal se proč. Odpověď je důvod (lvi spí 20 hodin)." },
            { prompt: "Zoo (6): one of the ___ exciting days of the summer.", answer: "most", explanation: "one of the most… = jeden z nej…" }
          ]
        }
      ]
    }
  ]
});

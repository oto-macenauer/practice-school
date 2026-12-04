// Lesson: what the Cambridge B1 Preliminary (PET) for Schools exam looks like and how the daily
// PET practice in this app prepares for it. Facts from the official handbook: docs/pet/research.md.
School.register({
  id: "5-anglictina-pet-o-zkousce",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Co je B1 Preliminary (PET)?</h2>" +
        "<p><b>B1 Preliminary for Schools</b> (dříve PET) je mezinárodní zkouška z angličtiny od Cambridge. " +
        "Kdo ji složí, dostane certifikát, že umí anglicky na úrovni <b>B1</b> – domluví se na cestách, " +
        "rozumí jednoduchým článkům a napíše krátký e-mail nebo příběh.</p>" +
        "<p>Zkouška má <b>4 části</b> a každá se počítá stejně (25 %):</p>"
    },
    {
      type: "table",
      head: ["Část", "Čas", "Co tě čeká"],
      rows: [
        ["📖 Reading (čtení)", "45 min", "6 částí, 32 otázek: cedulky a zprávy, přiřazování lidí k textům, delší článek, chybějící věty, výběr slova do textu, doplň jedno slovo"],
        ["✍️ Writing (psaní)", "45 min", "e-mail asi o 100 slovech (odpověz na 4 poznámky) + článek nebo příběh asi o 100 slovech"],
        ["🎧 Listening (poslech)", "asi 30 min", "4 části, 25 otázek, každou nahrávku slyšíš dvakrát: obrázky, rozhovory kamarádů, doplň poznámky, rozhovor v rádiu"],
        ["🗣️ Speaking (mluvení)", "12 min", "ve dvojici: otázky o tobě, popis fotky, společná diskuze, tvůj názor"]
      ]
    },
    {
      type: "text",
      html:
        "<h2>Kolik je potřeba?</h2>" +
        "<p>Body ze všech čtyř částí se zprůměrují. Není potřeba projít každou částí zvlášť – co pokazíš v jedné, můžeš dohnat v jiné. " +
        "Pro úspěch potřebuješ zhruba:</p>" +
        "<ul>" +
        "<li><b>Reading</b> 23 z 32 bodů (72 %)</li>" +
        "<li><b>Listening</b> 18 z 25 bodů (72 %)</li>" +
        "<li><b>Writing</b> 24 ze 40 bodů (60 %)</li>" +
        "<li><b>Speaking</b> 18 ze 30 bodů (60 %)</li>" +
        "</ul>" +
        "<p>Za špatnou odpověď se body neodečítají – <b>nikdy nenechávej odpověď prázdnou</b>, raději typuj.</p>" +
        "<h2>Jak se tu připravovat</h2>" +
        "<p>Každý den <b>10–15 minut</b> stačí, když vydržíš. Každé cvičení „PET –“ trénuje jednu část zkoušky. " +
        "Jednou za 1–2 týdny si napiš <b>mini-test</b> a podívej se, jestli máš aspoň 72 %.</p>"
    },
    {
      type: "table",
      head: ["Den", "Co procvičit"],
      rows: [
        ["Pondělí", "Reading 1 – cedulky a zprávy + Reading 5 – vyber slovo"],
        ["Úterý", "Listening 1 – obrázky + Listening 2 – rozhovory"],
        ["Středa", "Reading 2, 3 nebo 4 – jeden delší text"],
        ["Čtvrtek", "Reading 6 – doplň jedno slovo + Listening 3 – poznámky"],
        ["Pátek", "Listening 4 – rozhovor v rádiu"],
        ["Sobota", "Writing – e-mail, příběh nebo článek"],
        ["Neděle", "volno 🙂"],
        ["Každých 1–2 týdny", "co ti nejde (tlačítko „Chyby“) nebo mini-test"],
        ["Každý týden", "jedna lekce „PET – gramatika“ a její procvičení"]
      ]
    },
    {
      type: "text",
      html:
        "<h2>Triky, které fungují</h2>" +
        "<ul>" +
        "<li><b>Pozor na stejná slova.</b> Špatná odpověď často používá stejná slova jako text, ale znamená něco jiného. Hledej <b>stejný význam</b>, ne stejná slova.</li>" +
        "<li><b>V poslechu zazní všechno.</b> Uslyšíš všechny tři možnosti – jen jedna je ta pravá. Poslouchej, co lidé <i>odmítnou</i> nebo <i>změní</i> („I wanted to…, but…“).</li>" +
        "<li><b>„They agree that…“</b> = musí souhlasit <b>oba</b>, ne jen jeden.</li>" +
        "<li><b>Pocity nikdo neřekne přímo.</b> Místo „I was happy“ uslyšíš „I can't wait to go again“.</li>" +
        "<li><b>Po vysvětlení chyby</b> si přečti, proč jsou špatně i ty ostatní možnosti – přesně to se u zkoušky hodí.</li>" +
        "<li><b>Neznámé slovo nevadí.</b> Často ho k odpovědi nepotřebuješ – čti dál a hádej z okolí.</li>" +
        "</ul>"
    }
  ],
  sections: [
    {
      id: "o-zkousce",
      title: "Víš, jak vypadá zkouška?",
      icon: "🎯",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      items: [
        { prompt: "Kolik částí má zkouška B1 Preliminary?", options: ["4", "3", "6"], answer: "4", explanation: "Reading, Writing, Listening a Speaking." },
        { prompt: "Kolikrát uslyšíš každou nahrávku v poslechu?", options: ["2×", "1×", "3×"], answer: "2×", explanation: "Každá nahrávka zazní dvakrát." },
        { prompt: "Kolik procent potřebuješ zhruba v Readingu a Listeningu?", options: ["72 %", "50 %", "90 %"], answer: "72 %", explanation: "Asi 23 z 32 v Readingu a 18 z 25 v Listeningu." },
        { prompt: "Nevíš odpověď. Co uděláš?", options: ["Typuju – za chybu se body neodečítají.", "Nechám ji prázdnou.", "Napíšu dvě odpovědi."], answer: "Typuju – za chybu se body neodečítají.", explanation: "Špatná odpověď nic nestojí, prázdná odpověď je jistá nula." },
        { prompt: "„They agree that…“ znamená, že…", options: ["souhlasí oba mluvčí", "souhlasí aspoň jeden", "se hádají"], answer: "souhlasí oba mluvčí", explanation: "Správná je jen věc, se kterou souhlasí oba." },
        { prompt: "Jak dlouhý má být e-mail v části Writing?", options: ["asi 100 slov", "asi 30 slov", "asi 300 slov"], answer: "asi 100 slov", explanation: "E-mail i článek/příběh mají asi 100 slov." }
      ]
    }
  ]
});

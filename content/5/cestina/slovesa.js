// Čeština 5. třída – slovesa: infinitiv, osoba, číslo, čas, způsob, časování,
// tvary jednoduché a složené, zvratná slovesa.
School.register({
  id: "5-cestina-slovesa",
  lesson: [
    {
      type: "text",
      html:
        "<h2>Slovesa – 5. slovní druh</h2>" +
        "<p>Slovesa vyjadřují, <b>co někdo dělá</b> (běží, píše), <b>co se s ním děje</b> (roste, stárne) nebo <b>v jakém je stavu</b> (spí, leží). " +
        "Slovesa se <b>časují</b> – mění tvar podle osoby, čísla, času a způsobu.</p>" +
        "<ul>" +
        "<li><b>Infinitiv (neurčitek)</b> – základní tvar, končí na <b>-t</b> (dříve -ti) nebo <b>-ct</b>: <i>psát, číst, nést, péct, moct</i>. Neurčujeme u něj osobu, číslo ani čas.</li>" +
        "<li><b>Určitý tvar</b> – můžeme u něj určit osobu, číslo, čas a způsob: <i>píšu, četli jsme, nes!</i></li>" +
        "</ul>"
    },
    {
      type: "table",
      head: ["osoba", "číslo jednotné", "číslo množné"],
      rows: [
        ["1. osoba", "já píšu", "my píšeme"],
        ["2. osoba", "ty píšeš", "vy píšete"],
        ["3. osoba", "on, ona, ono píše", "oni, ony, ona píšou (píší)"]
      ]
    },
    {
      type: "text",
      html:
        "<h2>Čas</h2>" +
        "<ul>" +
        "<li><b>minulý</b> – děj už proběhl: <i>psal jsem, četla, běželi jsme</i></li>" +
        "<li><b>přítomný</b> – děj probíhá teď: <i>píšu, čte, běžíme</i></li>" +
        "<li><b>budoucí</b> – děj teprve bude: <i>budu psát, přečte, poběžíme</i></li>" +
        "</ul>" +
        "<h2>Způsob</h2>" +
        "<ul>" +
        "<li><b>oznamovací</b> – něco oznamujeme (ve všech časech): <i>Píšu úkol. Psal jsem úkol. Budu psát úkol.</i></li>" +
        "<li><b>rozkazovací</b> – přikazujeme, prosíme: <i>Piš! Pojďme! Čtěte!</i></li>" +
        "<li><b>podmiňovací</b> – co by se stalo, kdyby…: <i>psal bych, četli bychom, šla bys</i></li>" +
        "</ul>"
    },
    {
      type: "text",
      html:
        "<h2>Tvary jednoduché a složené</h2>" +
        "<ul>" +
        "<li><b>jednoduchý</b> tvar = jedno slovo: <i>píšu, čti, přišel</i> (3. osoba minulého času: <i>on přišel</i>)</li>" +
        "<li><b>složený</b> tvar = víc slov: <i>budu psát, psal jsem, psal bych, přišli jsme</i></li>" +
        "<li>⚠️ Ve složeném tvaru určujeme všechno <b>dohromady</b>: <i>budu psát</i> = 1. os., č. j., čas budoucí, způsob oznamovací.</li>" +
        "</ul>" +
        "<h2>Zvratná slovesa</h2>" +
        "<p>Mají u sebe zájmeno <b>se</b> nebo <b>si</b>, které k nim patří: <i>smát se, bát se, hrát si, myslet si, učit se</i>. " +
        "Při určování ho bereme jako součást slovesa.</p>"
    },
    {
      type: "table",
      head: ["sloveso", "osoba", "číslo", "čas", "způsob"],
      rows: [
        ["čteme", "1.", "množné", "přítomný", "oznamovací"],
        ["psala jsi", "2.", "jednotné", "minulý", "oznamovací"],
        ["budou hrát", "3.", "množné", "budoucí", "oznamovací"],
        ["běž!", "2.", "jednotné", "–", "rozkazovací"],
        ["šli bychom", "1.", "množné", "–", "podmiňovací"]
      ]
    }
  ],
  sections: [
    {
      id: "infinitiv",
      title: "Infinitiv",
      icon: "🔤",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Které sloveso je v infinitivu?", options: ["plavat", "plavu", "plaval", "plav"], answer: "plavat", explanation: "Infinitiv končí na -t." },
        { prompt: "Které sloveso je v infinitivu (končí na -ct)?", options: ["péct", "peču", "pekl", "peč"], answer: "péct", explanation: "Infinitiv může končit i na -ct (péct, moct)." },
        { prompt: "Infinitiv slovesa „píšeme“ je:", options: ["psát", "píšu", "psali", "piš"], answer: "psát" },
        { prompt: "Infinitiv slovesa „jdou“ je:", options: ["jít", "šli", "jdi", "jdu"], answer: "jít" },
        { prompt: "Co u infinitivu NEURČUJEME?", options: ["osobu, číslo ani čas", "jen způsob", "jen osobu", "nic, určujeme vše"], answer: "osobu, číslo ani čas", explanation: "Infinitiv je neurčitý tvar." }
      ]
    },
    {
      id: "osoba-cislo",
      title: "Osoba a číslo",
      icon: "👥",
      type: "choice",
      instructions: "Urči osobu a číslo.",
      pick: "auto",
      items: [
        { prompt: "zpíváme", options: ["1. os. č. mn.", "1. os. č. j.", "3. os. č. mn.", "2. os. č. mn."], answer: "1. os. č. mn.", explanation: "my zpíváme" },
        { prompt: "čteš", options: ["2. os. č. j.", "2. os. č. mn.", "1. os. č. j.", "3. os. č. j."], answer: "2. os. č. j.", explanation: "ty čteš" },
        { prompt: "skáčou", options: ["3. os. č. mn.", "3. os. č. j.", "1. os. č. mn.", "2. os. č. mn."], answer: "3. os. č. mn.", explanation: "oni skáčou" },
        { prompt: "nosíte", options: ["2. os. č. mn.", "2. os. č. j.", "1. os. č. mn.", "3. os. č. mn."], answer: "2. os. č. mn.", explanation: "vy nosíte" },
        { prompt: "maluje", options: ["3. os. č. j.", "3. os. č. mn.", "1. os. č. j.", "2. os. č. j."], answer: "3. os. č. j.", explanation: "on/ona maluje" },
        { prompt: "běžel jsem", options: ["1. os. č. j.", "3. os. č. j.", "1. os. č. mn.", "2. os. č. j."], answer: "1. os. č. j.", explanation: "já jsem běžel" }
      ]
    },
    {
      id: "cas",
      title: "Čas",
      icon: "⏰",
      type: "choice",
      instructions: "Urči čas slovesa.",
      pick: "auto",
      items: [
        { prompt: "budeme stavět", options: ["budoucí", "přítomný", "minulý"], answer: "budoucí" },
        { prompt: "kreslila", options: ["minulý", "přítomný", "budoucí"], answer: "minulý" },
        { prompt: "spíme", options: ["přítomný", "minulý", "budoucí"], answer: "přítomný" },
        { prompt: "přijdu", options: ["budoucí", "přítomný", "minulý"], answer: "budoucí", explanation: "přijdu = teprve přijdu (bude)." },
        { prompt: "hráli jste", options: ["minulý", "budoucí", "přítomný"], answer: "minulý" },
        { prompt: "napíšou", options: ["budoucí", "přítomný", "minulý"], answer: "budoucí", explanation: "napíšou = teprve napíšou." }
      ]
    },
    {
      id: "zpusob",
      title: "Způsob",
      icon: "🗣️",
      type: "choice",
      instructions: "Urči způsob slovesa.",
      pick: "auto",
      items: [
        { prompt: "Zavři dveře!", options: ["rozkazovací", "oznamovací", "podmiňovací"], answer: "rozkazovací" },
        { prompt: "Šel bych ven.", options: ["podmiňovací", "oznamovací", "rozkazovací"], answer: "podmiňovací" },
        { prompt: "Venku prší.", options: ["oznamovací", "podmiňovací", "rozkazovací"], answer: "oznamovací" },
        { prompt: "Pojďme domů!", options: ["rozkazovací", "oznamovací", "podmiňovací"], answer: "rozkazovací" },
        { prompt: "Koupili bychom si zmrzlinu.", options: ["podmiňovací", "oznamovací", "rozkazovací"], answer: "podmiňovací" },
        { prompt: "Zítra pojedeme na hory.", options: ["oznamovací", "podmiňovací", "rozkazovací"], answer: "oznamovací" }
      ]
    },
    {
      id: "tvary",
      title: "Tvary jednoduché a složené, zvratná slovesa",
      icon: "🧩",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Který tvar je složený?", options: ["budu číst", "čtu", "čti", "četl"], answer: "budu číst", explanation: "Složený tvar má víc slov." },
        { prompt: "Který tvar je jednoduchý?", options: ["skáče", "skákal jsem", "budu skákat", "skákal bych"], answer: "skáče" },
        { prompt: "Které sloveso je zvratné?", options: ["smát se", "smět", "smést", "smažit"], answer: "smát se", explanation: "Zvratná slovesa mají se nebo si." },
        { prompt: "Které sloveso je zvratné (se, nebo si)?", options: ["hrát si", "hrát", "hrabat", "hrnout"], answer: "hrát si" },
        { prompt: "Kolik sloves je ve větě: „Ráno jsem vstal, umyl se a šel do školy.“", options: ["3", "2", "4", "5"], answer: "3", explanation: "jsem vstal, umyl se, šel." }
      ]
    },
    {
      id: "urci-vse",
      title: "Urči všechno",
      icon: "🎯",
      type: "choice",
      instructions: "Urči osobu, číslo, čas a způsob.",
      pick: "auto",
      items: [
        { prompt: "čteme", options: ["1. os., č. mn., přítomný, oznam.", "1. os., č. j., přítomný, oznam.", "3. os., č. mn., budoucí, oznam.", "1. os., č. mn., minulý, oznam."], answer: "1. os., č. mn., přítomný, oznam." },
        { prompt: "psala jsi", options: ["2. os., č. j., minulý, oznam.", "3. os., č. j., minulý, oznam.", "2. os., č. mn., minulý, oznam.", "2. os., č. j., přítomný, oznam."], answer: "2. os., č. j., minulý, oznam." },
        { prompt: "budou plavat", options: ["3. os., č. mn., budoucí, oznam.", "3. os., č. j., budoucí, oznam.", "1. os., č. mn., budoucí, oznam.", "3. os., č. mn., přítomný, oznam."], answer: "3. os., č. mn., budoucí, oznam." },
        { prompt: "nes!", options: ["2. os., č. j., rozkazovací", "2. os., č. mn., rozkazovací", "1. os., č. j., rozkazovací", "2. os., č. j., podmiňovací"], answer: "2. os., č. j., rozkazovací" },
        { prompt: "šli bychom", options: ["1. os., č. mn., podmiňovací", "3. os., č. mn., podmiňovací", "1. os., č. mn., minulý, oznam.", "1. os., č. j., podmiňovací"], answer: "1. os., č. mn., podmiňovací" }
      ]
    }
  ]
});

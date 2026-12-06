// Test: čeština 5. třída – slovní druhy a slovesa (osoba, číslo, čas, způsob, infinitiv,
// tvary jednoduché a složené), druhy slov podle významu. Prosinec 2026.
School.register({
  id: "5-cestina-slovni-druhy-slovesa-test",
  sections: [
    {
      id: "urci-druh",
      title: "Urči slovní druh",
      icon: "🔢",
      type: "choice",
      instructions: "Urči slovní druh slova psaného VELKÝMI písmeny.",
      pick: "auto",
      items: [
        { prompt: "Na stole leží ČERVENÉ jablko.", options: ["přídavné jméno", "podstatné jméno", "příslovce", "sloveso"], answer: "přídavné jméno" },
        { prompt: "Pes RYCHLE běžel k lesu.", options: ["příslovce", "přídavné jméno", "sloveso", "spojka"], answer: "příslovce" },
        { prompt: "Šli jsme DO kina.", options: ["předložka", "spojka", "částice", "příslovce"], answer: "předložka" },
        { prompt: "Mám psa A kočku.", options: ["spojka", "předložka", "částice", "citoslovce"], answer: "spojka" },
        { prompt: "AU, to bolí!", options: ["citoslovce", "částice", "příslovce", "spojka"], answer: "citoslovce" },
        { prompt: "Koupil jsem TŘI rohlíky.", options: ["číslovka", "zájmeno", "přídavné jméno", "příslovce"], answer: "číslovka" },
        { prompt: "ONA zpívá v pěveckém sboru.", options: ["zájmeno", "podstatné jméno", "částice", "číslovka"], answer: "zájmeno" },
        { prompt: "KÉŽ by už byly prázdniny!", options: ["částice", "citoslovce", "spojka", "příslovce"], answer: "částice" },
        { prompt: "Babička PEČE koláč.", options: ["sloveso", "podstatné jméno", "příslovce", "přídavné jméno"], answer: "sloveso" },
        { prompt: "Ve škole máme nového UČITELE.", options: ["podstatné jméno", "přídavné jméno", "sloveso", "zájmeno"], answer: "podstatné jméno" }
      ]
    },
    {
      id: "ohebne",
      title: "Ohebné a neohebné",
      icon: "🔁",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Které slovo je neohebné?", options: ["včera", "strom", "zelený", "běžet"], answer: "včera", explanation: "včera = příslovce, nemění tvar." },
        { prompt: "Které slovo je ohebné?", options: ["kniha", "ale", "na", "hurá"], answer: "kniha", explanation: "kniha, knihy, knize… – skloňuje se." },
        { prompt: "Který slovní druh se časuje?", options: ["slovesa", "zájmena", "číslovky", "předložky"], answer: "slovesa" },
        { prompt: "Kolik je neohebných slovních druhů?", options: ["5", "4", "6", "10"], answer: "5", explanation: "příslovce, předložky, spojky, částice, citoslovce." }
      ]
    },
    {
      id: "urci-sloveso",
      title: "Urči sloveso",
      icon: "🎯",
      type: "choice",
      instructions: "Urči osobu, číslo, čas a způsob.",
      pick: "auto",
      items: [
        { prompt: "píšete", options: ["2. os., č. mn., přítomný, oznam.", "2. os., č. j., přítomný, oznam.", "1. os., č. mn., přítomný, oznam.", "2. os., č. mn., budoucí, oznam."], answer: "2. os., č. mn., přítomný, oznam." },
        { prompt: "zpívala jsem", options: ["1. os., č. j., minulý, oznam.", "3. os., č. j., minulý, oznam.", "1. os., č. mn., minulý, oznam.", "1. os., č. j., přítomný, oznam."], answer: "1. os., č. j., minulý, oznam." },
        { prompt: "budeme stavět", options: ["1. os., č. mn., budoucí, oznam.", "3. os., č. mn., budoucí, oznam.", "1. os., č. j., budoucí, oznam.", "1. os., č. mn., přítomný, oznam."], answer: "1. os., č. mn., budoucí, oznam." },
        { prompt: "běžte!", options: ["2. os., č. mn., rozkazovací", "2. os., č. j., rozkazovací", "1. os., č. mn., rozkazovací", "2. os., č. mn., podmiňovací"], answer: "2. os., č. mn., rozkazovací" },
        { prompt: "koupil by", options: ["3. os., č. j., podmiňovací", "1. os., č. j., podmiňovací", "3. os., č. j., minulý, oznam.", "3. os., č. mn., podmiňovací"], answer: "3. os., č. j., podmiňovací" },
        { prompt: "hrají", options: ["3. os., č. mn., přítomný, oznam.", "3. os., č. j., přítomný, oznam.", "2. os., č. mn., přítomný, oznam.", "3. os., č. mn., minulý, oznam."], answer: "3. os., č. mn., přítomný, oznam." }
      ]
    },
    {
      id: "kategorie",
      title: "Čas a způsob",
      icon: "⏰",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "V jakém čase je sloveso „uvaříme“?", options: ["budoucí", "přítomný", "minulý"], answer: "budoucí" },
        { prompt: "V jakém čase je sloveso „létali“?", options: ["minulý", "přítomný", "budoucí"], answer: "minulý" },
        { prompt: "V jakém způsobu je „Pomoz mi!“?", options: ["rozkazovací", "oznamovací", "podmiňovací"], answer: "rozkazovací" },
        { prompt: "V jakém způsobu je „Rád bych tě viděl.“?", options: ["podmiňovací", "oznamovací", "rozkazovací"], answer: "podmiňovací" },
        { prompt: "Který tvar je infinitiv?", options: ["nést", "nesu", "nesl", "nes"], answer: "nést" },
        { prompt: "Který tvar je složený?", options: ["četl bych", "čtu", "čti", "četl"], answer: "četl bych" },
        { prompt: "Které sloveso je zvratné?", options: ["učit se", "učitel", "učebnice", "vyučit"], answer: "učit se" }
      ]
    },
    {
      id: "napis-tvar",
      title: "Napiš tvar slovesa",
      icon: "✏️",
      type: "write",
      instructions: "Napiš sloveso ve správném tvaru.",
      pick: "auto",
      items: [
        { prompt: "nést → 1. osoba čísla množného, čas přítomný (my …)", answer: "neseme" },
        { prompt: "psát → 3. osoba čísla jednotného, čas přítomný (on …)", answer: "píše" },
        { prompt: "skákat → 2. osoba čísla jednotného, rozkazovací (ty …!)", answer: "skákej" },
        { prompt: "číst → 1. osoba čísla jednotného, čas budoucí (já …)", answer: "budu číst" },
        { prompt: "hrát → 1. osoba čísla množného, čas minulý (my …)", answer: "hráli jsme", accept: ["hrály jsme"] },
        { prompt: "„píšeme“ → infinitiv", answer: "psát" }
      ]
    },
    {
      id: "vyznam",
      title: "Slova podle významu",
      icon: "📚",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: "auto",
      items: [
        { prompt: "Synonymum ke slovu „hovořit“:", options: ["mluvit", "mlčet", "rozhovor", "poslouchat"], answer: "mluvit" },
        { prompt: "Antonymum ke slovu „teplý“:", options: ["studený", "horký", "vlažný", "oteplení"], answer: "studený" },
        { prompt: "Které slovo je mnohoznačné?", options: ["koruna", "lžíce", "úterý", "kladívko"], answer: "koruna" },
        { prompt: "Které slovo je nadřazené slovům „housle, kytara, buben“?", options: ["hudební nástroje", "hudba", "koncert", "zvuky"], answer: "hudební nástroje" },
        { prompt: "Které slovo je citově zabarvené?", options: ["zajíček", "zajíc", "zvíře", "les"], answer: "zajíček" }
      ]
    }
  ]
});

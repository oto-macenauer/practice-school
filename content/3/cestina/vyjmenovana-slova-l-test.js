// Čeština 3. třída – test: vyjmenovaná slova po L a slova příbuzná, zákeřné dvojice.
// Sections pick from bigger pools, so every retake is a slightly different test.
School.register({
  id: "3-cestina-vyjmenovana-slova-l-test",
  sections: [
    {
      id: "rada",
      title: "Řada po L",
      icon: "🎿",
      type: "choice",
      instructions: "Které slovo je vyjmenované?",
      pick: 4,
      items: [
        { prompt: "Které slovo je vyjmenované? (část nohy)", options: ["lýtko", "lilek", "lísat se", "listí"], answer: "lýtko", explanation: "Lýtko je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (jídlo jde do krku)", options: ["polykat", "políbit", "políčko", "politika"], answer: "polykat", explanation: "Polykat je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (voda teče)", options: ["plynout", "plivat", "plížit se", "plíce"], answer: "plynout", explanation: "Plynout je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (tiše plakat)", options: ["vzlykat", "vzlétnout", "vzít", "vzpírat"], answer: "vzlykat", explanation: "Vzlykat je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (hořká bylina)", options: ["pelyněk", "pelikán", "pelíšek", "pleťový"], answer: "pelyněk", explanation: "Pelyněk je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (pod kůrou stromu)", options: ["lýko", "líto", "lípa", "lis"], answer: "lýko", explanation: "Lýko je vyjmenované slovo." },
        { prompt: "Které slovo je vyjmenované? (zbytečně utrácet)", options: ["plýtvat", "plískanice", "plíšek", "plivnout"], answer: "plýtvat", explanation: "Plýtvat je vyjmenované slovo." },
        { prompt: "Které slovo do řady po L nepatří?", options: ["mlít", "mlýn", "slyšet", "lyže"], answer: "mlít", explanation: "Mlít není vyjmenované slovo." }
      ]
    },
    {
      id: "slova",
      title: "Doplň i/í, nebo y/ý",
      icon: "✏️",
      type: "choice",
      instructions: "Vyber správné písmeno.",
      pick: 8,
      items: [
        { prompt: "ml___nek na kávu", options: ["ý", "í"], answer: "ý", explanation: "Mlýnek – příbuzné k mlýn." },
        { prompt: "l___žařský vlek", options: ["y", "i"], answer: "y", explanation: "Lyžařský – příbuzné k lyže." },
        { prompt: "l___stek do kina", options: ["í", "ý"], answer: "í", explanation: "Lístek není vyjmenované slovo." },
        { prompt: "pl___nový sporák", options: ["y", "i"], answer: "y", explanation: "Plynový – příbuzné k plynout." },
        { prompt: "pl___vat", options: ["i", "y"], answer: "i", explanation: "Plivat není vyjmenované slovo." },
        { prompt: "nesl___šící", options: ["y", "i"], answer: "y", explanation: "Neslyšící – příbuzné k slyšet." },
        { prompt: "bl___skavý", options: ["y", "i"], answer: "y", explanation: "Blýskavý – příbuzné k blýskat se." },
        { prompt: "bl___zký", options: ["í", "ý"], answer: "í", explanation: "Blízký = nedaleko. Není vyjmenované." },
        { prompt: "l___sina", options: ["y", "i"], answer: "y", explanation: "Lysina – příbuzné k lysý." },
        { prompt: "l___monáda", options: ["i", "y"], answer: "i", explanation: "Limonáda není vyjmenované slovo." },
        { prompt: "pl___šák", options: ["y", "i"], answer: "y", explanation: "Plyšák – příbuzné k plyš." },
        { prompt: "spol___kat", options: ["y", "i"], answer: "y", explanation: "Spolykat – příbuzné k polykat." },
        { prompt: "ml___t kávu", options: ["í", "ý"], answer: "í", explanation: "Mlít není vyjmenované slovo." },
        { prompt: "l___kový koš", options: ["ý", "í"], answer: "ý", explanation: "Lýkový – příbuzné k lýko." }
      ]
    },
    {
      id: "vety",
      title: "Vyjmenovaná slova ve větách",
      icon: "📖",
      type: "choice",
      instructions: "Doplň správná písmena.",
      pick: 5,
      items: [
        { prompt: "Ml___nář nesl pytel do ml___na.", options: ["y, ý", "i, í", "y, í", "i, ý"], answer: "y, ý", explanation: "Mlynář a mlýn – vyjmenovaná a příbuzná slova." },
        { prompt: "Venku se bl___ská a je sl___šet hrom.", options: ["ý, y", "í, i", "ý, i", "í, y"], answer: "ý, y", explanation: "Blýská se, slyšet – vyjmenovaná slova." },
        { prompt: "Dítě v postýlce tiše vzl___kalo.", options: ["y", "i"], answer: "y", explanation: "Vzlykat – vyjmenované slovo." },
        { prompt: "Dědeček má na hlavě l___sinu.", options: ["y", "i"], answer: "y", explanation: "Lysina – příbuzné k lysý." },
        { prompt: "Řeka pomalu pl___ne k moři.", options: ["y", "i"], answer: "y", explanation: "Plyne – vyjmenované slovo plynout." },
        { prompt: "Na rybníku plavou l___sky.", options: ["y", "í"], answer: "y", explanation: "Lyska je vodní pták." },
        { prompt: "Na l___sce rostou oříšky.", options: ["í", "y"], answer: "í", explanation: "Líska je keř s oříšky." },
        { prompt: "Pejsek l___že kost.", options: ["í", "y"], answer: "í", explanation: "Líže – od slova lízat." },
        { prompt: "Mamka nám dala namazat l___že.", options: ["y", "í"], answer: "y", explanation: "Lyže – jezdíme na nich po sněhu." },
        { prompt: "Neměli bychom pl___tvat jídlem.", options: ["ý", "í"], answer: "ý", explanation: "Plýtvat – vyjmenované slovo." },
        { prompt: "Při běhu mě bolí l___tko.", options: ["ý", "í"], answer: "ý", explanation: "Lýtko – vyjmenované slovo." }
      ]
    },
    {
      id: "pribuzna",
      title: "Slova příbuzná",
      icon: "🌳",
      type: "choice",
      instructions: "Vyber správnou odpověď.",
      pick: 3,
      items: [
        { prompt: "Které slovo je příbuzné ke slovu mlýn?", options: ["mlýnek", "mlít", "mlsat", "mlha"], answer: "mlýnek", explanation: "Mlýnek je malý mlýn." },
        { prompt: "Které slovo je příbuzné ke slovu plynout?", options: ["plynulý", "plivat", "plíce", "plíšek"], answer: "plynulý", explanation: "Plynulý = plyne bez zastavení." },
        { prompt: "Které slovo je příbuzné ke slovu lyže?", options: ["lyžovat", "líže", "lízátko", "lípa"], answer: "lyžovat", explanation: "Lyžovat = jezdit na lyžích." },
        { prompt: "Které slovo NENÍ příbuzné ke slovu lysý?", options: ["líska", "lysina", "lyska", "lysá hora"], answer: "líska", explanation: "Líska je keř, píše se s í." },
        { prompt: "Které slovo NENÍ příbuzné ke slovu slyšet?", options: ["slibovat", "neslyšící", "uslyšet", "slyšitelný"], answer: "slibovat", explanation: "Slibovat = dát slib." }
      ]
    }
  ]
});
